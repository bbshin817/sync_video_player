<?php

namespace Src\Http;
class Response
{
	public static function header()
	{
		header("Access-Control-Allow-Origin: *");
	}

	public static function json($payload, $statusCode = 200)
	{
		Response::header();
		header("HTTP/1.1 {$statusCode}");
		header("Content-Type: application/json");
		echo json_encode($payload);
		exit();
	}
}