import { useContext, useId } from 'preact/hooks';

import { AppState } from '@/index';

export const CheckboxInput = () => {
    const inputId = useId();

    const { showDoubled } = useContext(AppState);

    const onInput = () => {
        showDoubled.value = !showDoubled.value;
    }

    return (
        <>
            <label htmlFor={inputId}>Double Value?</label>
            <input type="checkbox" id={inputId} checked={showDoubled.value} onInput={onInput} />
        </>
    )
}