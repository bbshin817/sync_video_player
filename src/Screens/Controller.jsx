import React, { useEffect, useState } from 'react'
import css from './Controller.module.css'
import classNames from 'classnames';
import { useOperation } from '../Provider/Operation';
import { PlayFill } from 'react-bootstrap-icons';

const Controller = () => {
	const { operate } = useOperation();
	const [videos, setVideos] = useState([]);
	const [activeVideoId, setActiveVideoId] = useState(null);

	useEffect(() => {
		(async () => {
			setVideos(await (await fetch(`${import.meta.env.VITE_ROOT}/video_manifest.json`)).json());
		})();
	}, []);

	const setVideoId = (videoId) => {
		operate({
			operation_type : 'load_video',
			video_id : videoId
		});
		setActiveVideoId(videoId);
	}

	const play = () => {
		operate({
			operation_type : 'play'
		});
	}

	return (
		<div className={css.container}>
			<div className={css.videos}>
				{videos.map((video, index) => (
					<button className={classNames(css.videoButton, video.id === activeVideoId && css.active)} onClick={() => setVideoId(video.id)}>
						{video.title}
					</button>
				))}
			</div>
			<div className={css.controllers}>
				<button className={classNames(css.controlButton, css.play)} onClick={play}>
					<PlayFill />
				</button>
			</div>
		</div>
	)
}

export default Controller