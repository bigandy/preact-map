// Must be the first import
import "preact/debug";

import { LocationProvider, Router, Route, hydrate, prerender as ssr } from 'preact-iso';

import { createContext } from 'preact';

import { createAppState } from '@state/globalAppState';

import { Header } from './components/Header.jsx';
import { Home } from '@pages/Home';
import { TodoPage } from '@pages/TODOs';
import { NotFound } from '@pages/_404';

import '@styles/style.css';
import { useContext } from 'preact/hooks';

export const AppState = createContext(null);

const AppWrapper = () => (
	<AppState.Provider value={createAppState()}>
		<App />
	</AppState.Provider>
);

export function App() {
	const { output } = useContext(AppState);

	return (
		<LocationProvider>
			<Header>
				{output}
			</Header>
			<main>
				<Router>
					<Route path="/" component={Home} />
					<Route path="/todos" component={TodoPage} />
					<Route default component={NotFound} />
				</Router>
			</main>
		</LocationProvider>
	);
}

if (typeof window !== 'undefined') {
	hydrate(<AppWrapper />, document.getElementById('app'));
}

export async function prerender(data) {
	return await ssr(<AppWrapper {...data} />);
}
