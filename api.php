<?php
/* Trilha da Duda — API de contas (com liberação pelo responsável), progresso e relatório.
   Os dados ficam em arquivos JSON fora da pasta pública. */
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
function out($v, $code = 200) { header('Content-Type: application/json; charset=utf-8'); http_response_code($code); echo json_encode($v, JSON_UNESCAPED_UNICODE); exit; }
function fail($msg, $code = 400) { out(['ok' => false, 'erro' => $msg], $code); }
function page($titulo, $msg) { header('Content-Type: text/html; charset=utf-8'); echo '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Trilha da Duda</title><body style="font:18px system-ui;background:#1b1830;color:#f4eefe;display:grid;place-items:center;min-height:90vh;margin:0"><div style="max-width:520px;padding:24px;background:#27223f;border-radius:20px"><h1 style="color:#ffc23d">'.htmlspecialchars($titulo).'</h1><p>'.$msg.'</p><p><a style="color:#ff6b4a" href="./#relatorio">Abrir o relatório do responsável</a></p></div></body>'; exit; }
function slug($s) { $s = mb_strtolower(trim($s), 'UTF-8'); $s = preg_replace('/[^\p{L}\p{N}]+/u', '-', $s); return trim($s, '-'); }
function secret() { global $D; $f = "$D/secret.txt"; if (!file_exists($f)) file_put_contents($f, bin2hex(random_bytes(32))); return trim(file_get_contents($f)); }
function sig($id, $acao) { return hash_hmac('sha256', "$id|$acao", secret()); }
function base_url() { $h = $_SERVER['HTTP_HOST'] ?? 'duda.rafaell1245.online'; return 'https://' . $h . rtrim(dirname($_SERVER['SCRIPT_NAME'] ?? '/'), '/\\') . '/'; }
function user_by_token($tok) {
  if (!$tok || strlen($tok) < 20) return null;
  foreach (rj('users.json', []) as $id => $u) if (in_array(hash('sha256', $tok), $u['tokens'] ?? [], true)) return [$id, $u];
  return null;
}
function parent_ok($senha) { $p = rj('parent.json', []); if (!$p || !password_verify((string)$senha, $p['hash'])) { usleep(700000); fail('Senha do responsável incorreta.', 401); } return $p; }
function avisa_responsavel($id, $nome) {
  $p = rj('parent.json', []); $to = $p['email'] ?? ''; if (!$to) return false;
  $ok = base_url() . 'api.php?a=aprovar&id=' . rawurlencode($id) . '&k=' . sig($id, 'aprovar');
  $no = base_url() . 'api.php?a=recusar&id=' . rawurlencode($id) . '&k=' . sig($id, 'recusar');
  $host = preg_replace('/^[^.]+\./', '', $_SERVER['HTTP_HOST'] ?? 'rafaell1245.online');
  $html = '<p>Olá! Alguém pediu acesso à <b>Trilha da Duda</b>.</p><p><b>Nome informado:</b> '.htmlspecialchars($nome).'<br><b>Quando:</b> '.date('d/m/Y H:i').'</p>'.
    '<p><a href="'.$ok.'" style="background:#0f9a95;color:#fff;padding:10px 16px;border-radius:10px;text-decoration:none">Liberar acesso</a> &nbsp; '.
    '<a href="'.$no.'" style="background:#e5484d;color:#fff;padding:10px 16px;border-radius:10px;text-decoration:none">Recusar</a></p><p>Se você não reconhece esse nome, clique em Recusar.</p>';
  $headers = "MIME-Version: 1.0\r\nContent-Type: text/html; charset=UTF-8\r\nFrom: Trilha da Duda <no-reply@$host>\r\n";
  return @mail($to, '=?UTF-8?B?' . base64_encode('Trilha da Duda: pedido de acesso de ' . $nome) . '?=', $html, $headers);
}

$a = $_GET['a'] ?? '';
/* Links do e-mail (GET) */
if ($_SERVER['REQUEST_METHOD'] === 'GET' && ($a === 'aprovar' || $a === 'recusar')) {
  $id = $_GET['id'] ?? ''; $k = $_GET['k'] ?? '';
  $users = rj('users.json', []);
  if (!isset($users[$id]) || !hash_equals(sig($id, $a), $k)) page('Link inválido', 'Esse link não é válido ou já expirou.');
  $users[$id]['status'] = $a === 'aprovar' ? 'ok' : 'recusado'; $users[$id]['decidido'] = date('c');
  wj('users.json', $users);
  page($a === 'aprovar' ? 'Acesso liberado!' : 'Acesso recusado', $a === 'aprovar' ? '<b>'.htmlspecialchars($users[$id]['nome']).'</b> já pode entrar na Trilha com o nome e a senha que criou.' : 'O pedido de <b>'.htmlspecialchars($users[$id]['nome']).'</b> foi recusado. Essa pessoa não consegue entrar.');
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(['ok' => true, 'servico' => 'trilha-duda']);
$raw = file_get_contents('php://input');
if (strlen($raw) > 3000000) fail('Dados grandes demais.', 413);
$in = json_decode($raw, true) ?: [];
if (!$a) $a = $in['a'] ?? '';

switch ($a) {
  case 'register': {
    $nome = trim($in['nome'] ?? ''); $pin = (string)($in['senha'] ?? '');
    if (mb_strlen($nome) < 2 || mb_strlen($nome) > 40) fail('Digite um nome com 2 a 40 letras.');
    if (strlen($pin) < 4 || strlen($pin) > 40) fail('A senha precisa ter pelo menos 4 caracteres.');
    $id = slug($nome); if ($id === '') fail('Nome inválido.');
    $users = rj('users.json', []);
    if (isset($users[$id])) fail('Já existe alguém com esse nome. Use "Entrar".');
    $pend = array_filter($users, fn($u) => ($u['status'] ?? 'ok') === 'pendente');
    if (count($pend) >= 20) fail('Muitos pedidos aguardando. Tente mais tarde.');
    $users[$id] = ['nome' => $nome, 'hash' => password_hash($pin, PASSWORD_DEFAULT), 'tokens' => [], 'criado' => date('c'), 'status' => 'pendente'];
    wj('users.json', $users);
    avisa_responsavel($id, $nome);
    out(['ok' => true, 'pendente' => true]);
  }
  case 'login': {
    $id = slug($in['nome'] ?? ''); $pin = (string)($in['senha'] ?? '');
    $users = rj('users.json', []);
    if (!isset($users[$id]) || !password_verify($pin, $users[$id]['hash'])) { usleep(700000); fail('Nome ou senha incorretos.', 401); }
    $stt = $users[$id]['status'] ?? 'ok';
    if ($stt === 'pendente') fail('Seu acesso ainda não foi liberado. Peça para o responsável liberar.', 403);
    if ($stt === 'recusado') fail('Esse acesso não foi liberado.', 403);
    $tok = bin2hex(random_bytes(24));
    $users[$id]['tokens'] = array_slice(array_merge([hash('sha256', $tok)], $users[$id]['tokens'] ?? []), 0, 8);
    wj('users.json', $users);
    out(['ok' => true, 'token' => $tok, 'nome' => $users[$id]['nome'], 'state' => rj("state_$id.json", null)]);
  }
  case 'load': {
    $u = user_by_token($in['token'] ?? ''); if (!$u || ($u[1]['status'] ?? 'ok') !== 'ok') fail('Sessão expirada. Entre de novo.', 401);
    out(['ok' => true, 'nome' => $u[1]['nome'], 'state' => rj("state_{$u[0]}.json", null)]);
  }
  case 'save': {
    $u = user_by_token($in['token'] ?? ''); if (!$u || ($u[1]['status'] ?? 'ok') !== 'ok') fail('Sessão expirada. Entre de novo.', 401);
    $id = $u[0];
    if (isset($in['state']) && is_array($in['state'])) { $st = $in['state']; $st['_salvo'] = date('c'); wj("state_$id.json", $st); }
    $ev = $in['events'] ?? [];
    if (is_array($ev) && $ev) {
      $lines = ''; $ip = $_SERVER['REMOTE_ADDR'] ?? '';
      foreach (array_slice($ev, 0, 500) as $e) { if (is_array($e)) { $e['srv'] = date('c'); if (($e['ty'] ?? '') === 'login') $e['ip'] = $ip; $lines .= json_encode($e, JSON_UNESCAPED_UNICODE) . "\n"; } }
      file_put_contents("$D/log_$id.jsonl", $lines, FILE_APPEND | LOCK_EX);
    }
    out(['ok' => true]);
  }
  case 'parent_status': out(['ok' => true, 'configurado' => (bool)rj('parent.json', [])]);
  case 'parent_setup': {
    if (rj('parent.json', [])) fail('A senha do responsável já foi criada.');
    $s = (string)($in['senha'] ?? ''); if (strlen($s) < 6) fail('Use pelo menos 6 caracteres.');
    $email = trim($in['email'] ?? ''); if ($email && !filter_var($email, FILTER_VALIDATE_EMAIL)) fail('E-mail inválido.');
    wj('parent.json', ['hash' => password_hash($s, PASSWORD_DEFAULT), 'email' => $email, 'criado' => date('c')]);
    out(['ok' => true]);
  }
  case 'config': {
    $p = parent_ok($in['senha'] ?? '');
    $email = trim($in['email'] ?? ''); if ($email && !filter_var($email, FILTER_VALIDATE_EMAIL)) fail('E-mail inválido.');
    $p['email'] = $email; wj('parent.json', $p); out(['ok' => true]);
  }
  case 'decidir': {
    parent_ok($in['senha'] ?? '');
    $id = $in['id'] ?? ''; $acao = $in['acao'] ?? '';
    $users = rj('users.json', []); if (!isset($users[$id])) fail('Conta não encontrada.');
    if ($acao === 'apagar') { unset($users[$id]); wj('users.json', $users); out(['ok' => true]); }
    $users[$id]['status'] = $acao === 'aprovar' ? 'ok' : 'recusado'; $users[$id]['decidido'] = date('c');
    if ($acao !== 'aprovar') $users[$id]['tokens'] = [];
    wj('users.json', $users); out(['ok' => true]);
  }
  case 'criar_aluno': {
    parent_ok($in['senha'] ?? '');
    $nome = trim($in['nome'] ?? ''); $pin = (string)($in['senha_aluno'] ?? '');
    if (mb_strlen($nome) < 2 || strlen($pin) < 4) fail('Informe o nome e uma senha de pelo menos 4 caracteres.');
    $id = slug($nome); $users = rj('users.json', []);
    if (isset($users[$id])) { $users[$id]['hash'] = password_hash($pin, PASSWORD_DEFAULT); $users[$id]['status'] = 'ok'; $users[$id]['tokens'] = []; }
    else $users[$id] = ['nome' => $nome, 'hash' => password_hash($pin, PASSWORD_DEFAULT), 'tokens' => [], 'criado' => date('c'), 'status' => 'ok'];
    wj('users.json', $users); out(['ok' => true]);
  }
  case 'report': {
    $p = parent_ok($in['senha'] ?? '');
    $res = [];
    foreach (rj('users.json', []) as $id => $u) {
      $ev = []; $f = "$D/log_$id.jsonl";
      if (file_exists($f)) foreach (file($f, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) as $l) { $j = json_decode($l, true); if ($j) $ev[] = $j; }
      $res[] = ['id' => $id, 'nome' => $u['nome'], 'criado' => $u['criado'], 'status' => $u['status'] ?? 'ok', 'state' => rj("state_$id.json", null), 'events' => $ev];
    }
    out(['ok' => true, 'email' => $p['email'] ?? '', 'alunos' => $res]);
  }
  default: fail('Ação desconhecida.');
}
