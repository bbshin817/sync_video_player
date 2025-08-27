import React, { createContext, useContext, useEffect, useState } from 'react'
import css from './VideoLoader.module.css'
import classNames from 'classnames';

const VideoLoaderContext = createContext();

const VideoLoaderProvider = ({ children }) => {
	const [loadedRatio, setLoadedRatio] = useState(null);
	const [videos, setVideos] = useState([]);

	useEffect(() => {
		(async () => {
			const videos = [];
			const videoList = await (await fetch(`${import.meta.env.VITE_ROOT}/video_manifest.json`)).json();
			for(let i = 0; i < videoList.length; i++) {
				const video = videoList[i];
				videos.push({
					...video,
					blob : await (await fetch(`${import.meta.env.VITE_ROOT}/${video.source}`)).blob()
				});
				setLoadedRatio((i + 1) / videoList.length * 100);
			}
			setVideos(videos);
			setLoadedRatio(100);
			setTimeout(() => setLoadedRatio(null), 2000);
		})();
	}, []);

	return (
		<VideoLoaderContext.Provider value={{ videos }}>
			<div className={classNames(css.ratio, loadedRatio && css.valued)}>
				<div style={{
					width : `${loadedRatio}%`
				}}></div>
			</div>
			{children}
		</VideoLoaderContext.Provider>
	)
}

const useVideoLoader = () => {
	return useContext(VideoLoaderContext);
}

export { VideoLoaderProvider, useVideoLoader }