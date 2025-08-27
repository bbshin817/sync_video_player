import React, { useEffect, useRef, useState } from 'react'
import { useOperation } from '../Provider/Operation'
import css from './Player.module.css'
import { useVideoLoader } from '../Provider/VideoLoader';
import classNames from 'classnames';

const Player = () => {
	const { operations } = useOperation();
	const { videos } = useVideoLoader();
	const [ videoSrc, setVideoSrc ] = useState(null);
	const [ isPlay, setIsPlay ] = useState(false);
	const [ video, setVideo ] = useState(null);
	const videoRef = useRef();

	useEffect(() => {
		if (0 == operations.length)
			return;
		operations.map(async (operation) => {
			switch(operation.operation_type)
			{
				case "load_video":
					setVideo(null);
					const video = videos[operation.video_id - 1];
					if (videoSrc)
						URL.revokeObjectURL(videoSrc);
					setVideoSrc(URL.createObjectURL(video.blob));
					setIsPlay(false);
					setTimeout(() => setVideo(video), 1000);
					break;
				case "play":
					const clockOffset = (Date.now() - operation.rtt / 2) - operation.now_at;
					const play = () => {
						if (operation.play_at <= Date.now() - clockOffset)
						{
							setIsPlay(true);
							videoRef.current.play();
						}
						else
							requestAnimationFrame(play);
					};
					play();
					break;
			}
		});
	}, [operations]);

	return (
		<div className={css.container}>
			<video className={classNames(css.video, isPlay && css.visible)} ref={videoRef} src={videoSrc} playsInline />
			{video &&
			<div className={css.videoMeta}>
				<div>{video.title}</div>
			</div>}
		</div>
	)
}

export default Player