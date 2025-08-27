<?php

namespace Src\Http;

class Request
{
	public static function getPayload()
	{
		$json = file_get_contents("php://input");
		$json = mb_convert_encoding($json, "UTF8", "ASCII, JIS, UTF-8, EUC-JP, SJIS-WIN");
		return json_decode($json, true);
	}
}