<?php

namespace Src;

class Operation
{
	public $operations = [];
	public static $operations_path = __DIR__ . "/../operations.json";
	public static $expire_sec = 60;

	public static function getCurrentOperations()
	{
		if (file_exists(Operation::$operations_path)) {
			$json = file_get_contents(Operation::$operations_path);
			$json = mb_convert_encoding($json, "UTF8", "ASCII, JIS, UTF-8, EUC-JP, SJIS-WIN");
			$json = json_decode($json, true);
		} else {
			$json = [];
		}
		return $json;
	}

	public static function saveOperations($operations)
	{
		file_put_contents(Operation::$operations_path, json_encode(array_values($operations)));
	}

	public function addOperation($operation)
	{
		$this->operations[] = $operation;
		return $this->operations;
	}

	public function emit()
	{
		$current_operations = Operation::getCurrentOperations();
		$index = end($current_operations)["index"];
		for($i = 0; $i<count($this->operations); $i++)
		{
			$this->operations[$i]["index"] = $index + $i + 1;
		}
		$current_operations = array_merge($current_operations, $this->operations);
		Operation::saveOperations($current_operations);
		return $this->operations;
	}
}