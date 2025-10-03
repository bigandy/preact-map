import '@styles/home.css';

import { Button } from "@components/Button";

import { useContext } from 'preact/hooks';

import { AppState } from '@/index';

import { CheckboxInput } from '@/components/CheckboxInput';


export function Home() {
	const { output, incrementCount } = useContext(AppState);

	const handleUpdateState = () => {
		incrementCount();
	};

	return (
		<div class="home">
			<h1>Get Started building Vite-powered Preact Apps </h1>

			<CheckboxInput />

			<Button handleClick={handleUpdateState}>{output}</Button>
			<Button handleClick={handleUpdateState}>{output}</Button>
			<Button handleClick={handleUpdateState}>{output}</Button>
		</div>
	);
}