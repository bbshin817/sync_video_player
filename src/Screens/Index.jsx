import React from 'react'
import css from './Index.module.css'
import { Link } from 'react-router-dom'

const Index = () => {
	return (
		<div className={css.links}>
			<Link to='controller'>Controller</Link>
			<Link to='player'>Player</Link>
		</div>
	)
}

export default Index