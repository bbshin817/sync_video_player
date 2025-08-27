<?php

use Src\Http\Request;
use Src\Http\Response;
use Src\Operation;

require_once __DIR__ . '/../../bootstrap.php';

$payload = Request::getPayload();

$instance = new Operation;

for($i = 0; $i < count($payload["operations"]); $i++)
{
	$operation = $payload["operations"][$i];
	switch($operation["operation_type"])
	{
		// 命令タイプ
		case "play":
			$operation["play_at"] = round(microtime(true) * 1000) + 2000;
			break;
		case "load_video":
			break;
		default:
			Response::json([
				"reason" => "無効な命令です"
			], 400);
	}
	$instance->addOperation($operation);
}

Response::json($instance->emit());

?>