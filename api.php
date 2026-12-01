<?php
/* Trilha da Duda — API simples de contas, progresso e relatório.
   Armazena em arquivos JSON fora da pasta pública (ou em data/ protegida por .htaccess). */
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function data_dir() {
  $out = dirname(__DIR__, 2) . '/trilha_duda_data';
  if (!is_dir($out)) @mkdir($out, 0700, true);
  if (is_dir($out) && is_writable($out)) return $out;
  $in = __DIR__ . '/data';
  if (!is_dir($in)) @mkdir($in, 0700, true);
  if (!file_exists($in . '/.htaccess')) @file_put_contents($in . '/.htaccess', "Require all denied\nDeny from all\n");
  return $in;
}
$D = data_dir();
function rj($f, $def) { global $D; $p = "$D/$f"; if (!file_exists($p)) return $def; $j = json_decode(file_get_contents($p), true); return is_array($j) ? $j : $def; }
function wj($f, $v) { global $D; $p = "$D/$f"; $tmp = $p . '.tmp'; file_put_contents($tmp, json_encode($v, JSON_UNESCAPED_UNICODE)); rename($tmp, $p); }
function out($v, $code = 200) { http_response_code($code); echo json_encode($v, JSON_UNESCAPED_UNICODE); exit; }
function fail($msg, $code = 400) { out(['ok' => false, 'erro' => $msg], $code); }
function slug($s) { $s = mb_strtolower(trim($s), 'UTF-8'); $s = preg_replace('/[^\p{L}\p{N}]+/u', '-', $s); return trim($s, '-'); }
function user_by_token($tok) {
  if (!$tok || strlen($tok) < 20) return null;
  foreach (rj('users.json', []) as $id => $u) if (in_array(hash('sha256', $tok), $u['tokens'] ?? [], true)) return [$id, $u];
  return null;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(['ok' => true, 'servico' => 'trilha-duda']);
$raw = file_get_contents('php://input');
if (strlen($raw) > 3000000) fail('Dados grandes demais.', 413);
$in = json_decode($raw, true) ?: [];
$a = $_GET['a'] ?? ($in['a'] ?? '');

switch ($a) {
  case 'register': {
    $nome = trim($in['nome'] ?? ''); $pin = (string)($in['senha'] ?? '');
    if (mb_strlen($nome) < 2 || mb_strlen($nome) > 40) fail('Digite um nome com 2 a 40 letras.');
    if (strlen($pin) < 4 || strlen($pin) > 40) fail('A senha precisa ter pelo menos 4 caracteres.');
    $id = slug($nome); if ($id === '') fail('Nome inválido.');
    $users = rj('users.json', []);
    if (isset($users[$id])) fail('Já existe alguém com esse nome. Use "Entrar".');
    $tok = bin2hex(random_bytes(24));
    $users[$id] = ['nome' => $nome, 'hash' => password_hash($pin, PASSWORD_DEFAULT), 'tokens' => [hash('sha256', $tok)], 'criado' => date('c')];
    wj('users.json', $users);
    out(['ok' => true, 'token' => $tok, 'nome' => $nome, 'state' => null]);
  }
  case 'login': {
    $id = slug($in['nome'] ?? ''); $pin = (string)($in['senha'] ?? '');
    $users = rj('users.json', []);
    if (!isset($users[$id]) || !password_verify($pin, $users[$id]['hash'])) { usleep(700000); fail('Nome ou senha incorretos.', 401); }
    $tok = bin2hex(random_bytes(24));
    $users[$id]['tokens'] = array_slice(array_merge([hash('sha256', $tok)], $users[$id]['tokens'] ?? []), 0, 8);
    wj('users.json', $users);
    out(['ok' => true, 'token' => $tok, 'nome' => $users[$id]['nome'], 'state' => rj("state_$id.json", null)]);
  }
  case 'load': {
    $u = user_by_token($in['token'] ?? ''); if (!$u) fail('Sessão expirada. Entre de novo.', 401);
    out(['ok' => true, 'nome' => $u[1]['nome'], 'state' => rj("state_{$u[0]}.json", null)]);
  }
  case 'save': {
    $u = user_by_token($in['token'] ?? ''); if (!$u) fail('Sessão expirada. Entre de novo.', 401);
    $id = $u[0];
    if (isset($in['state']) && is_array($in['state'])) { $st = $in['state']; $st['_salvo'] = date('c'); wj("state_$id.json", $st); }
    $ev = $in['events'] ?? [];
    if (is_array($ev) && $ev) {
      $lines = '';
      foreach (array_slice($ev, 0, 500) as $e) { if (is_array($e)) { $e['srv'] = date('c'); $lines .= json_encode($e, JSON_UNESCAPED_UNICODE) . "\n"; } }
      file_put_contents("$D/log_$id.jsonl", $lines, FILE_APPEND | LOCK_EX);
    }
    out(['ok' => true]);
  }
  case 'parent_status': {
    out(['ok' => true, 'configurado' => (bool)rj('parent.json', [])]);
  }
  case 'parent_setup': {
    if (rj('parent.json', [])) fail('A senha do responsável já foi criada.');
    $s = (string)($in['senha'] ?? ''); if (strlen($s) < 6) fail('Use pelo menos 6 caracteres.');
    wj('parent.json', ['hash' => password_hash($s, PASSWORD_DEFAULT), 'criado' => date('c')]);
    out(['ok' => true]);
  }
  case 'report': {
    $p = rj('parent.json', []);
    if (!$p || !password_verify((string)($in['senha'] ?? ''), $p['hash'])) { usleep(700000); fail('Senha do responsável incorreta.', 401); }
    $res = [];
    foreach (rj('users.json', []) as $id => $u) {
      $ev = [];
      $f = "$D/log_$id.jsonl";
      if (file_exists($f)) foreach (file($f, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $l) { $j = json_decode($l, true); if ($j) $ev[] = $j; }
      $res[] = ['id' => $id, 'nome' => $u['nome'], 'criado' => $u['criado'], 'state' => rj("state_$id.json", null), 'events' => $ev];
    }
    out(['ok' => true, 'alunos' => $res]);
  }
  default: fail('Ação desconhecida.');
}
