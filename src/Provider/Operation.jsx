import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { API } from '../Utils/API';

const OperationContext = createContext();

/**
 * @typedef {object} Operation
 * @property {"play" | "load_video"} operation_type
 */

/**
 * 
 * @typedef {object} OperationContextType
 * @property {Operation[]} operations
 * @property {(operation: Operation) => void} operate
 */

const OperationProvider = ({ children }) => {
	const [operations, setOperations] = useState([]);
	const index = useRef(0);

	const fetchOperations = async () => {
		try {
			const responses = await API("/operation/get", {
				index : index.current
			});
			if (0 < responses.response.length && index.current < responses.response[0].index)
			{
				const operations = responses.response.map((response) => ({
					...response,
					rtt : responses.rtt
				}));
				setOperations(operations);
				index.current = operations[operations.length - 1].index;
				localStorage.setItem('index', index.current);
			}
		} catch {

		}
	};

	const operate = (operation) => {
		API('/operation/push', {
			operations : [
				operation
			]
		});
	};

	useEffect(() => {
		const localStorageIndex = Number(localStorage.getItem('index'));
		index.current = localStorageIndex ?? 0;
		setInterval(fetchOperations, 1000);
	}, []);

	return (
		<OperationContext.Provider value={{ operations, operate }}>
			{children}
		</OperationContext.Provider>
	)
}

/**
 * 
 * @returns {OperationContextType}
 */
const useOperation = () => {
	return useContext(OperationContext);
}

export { OperationProvider, useOperation }