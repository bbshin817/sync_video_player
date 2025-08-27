<?php
require_once __DIR__ . '/../../bootstrap.php';

use Src\Http\Request;
use Src\Http\Response;
use Src\Operation;

$payload = Request::getPayload();

$operations = Operation::getCurrentOperations();

$response_operations = [];
for($i = $payload["index"]; $i < count($operations); $i++)
{
	$operations[$i]["now_at"] = round(microtime(true) * 1000);
	$response_operations[] = $operations[$i];
}

Response::json($response_operations);