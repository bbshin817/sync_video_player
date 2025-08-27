import { createRoot } from 'react-dom/client'
import './style.css'
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Controller from './Screens/Controller'
import Index from './Screens/Index'
import { ToastContainer } from 'react-toastify'
import { OperationProvider } from './Provider/Operation';
import { VideoLoaderProvider } from './Provider/VideoLoader';
import Player from './Screens/Player';

createRoot(document.getElementById('root')).render(
	<>
		<ToastContainer />
		<OperationProvider>
			<VideoLoaderProvider>
				<BrowserRouter>
					<Routes>
						<Route path='sync_video_player/' >
							<Route path='' element={<Index />} />
							<Route path='player/*' element={<Player />} />
							<Route path='controller/*' element={<Controller />} />
						</Route>
					</Routes>
				</BrowserRouter>
			</VideoLoaderProvider>
		</OperationProvider>
	</>
)