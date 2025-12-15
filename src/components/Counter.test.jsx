import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, test }  from "vitest";
import Counter from "./Counter";


describe('Counter file', ()=> {
    test('test counter up', async ()=> {
        render(<Counter/>)
        const counter = screen.getByTestId('counter')
        const up = screen.getByTestId('up')

        expect(counter).toHaveTextContent('0')
        fireEvent.click(up)
        await waitFor(()=> {
         expect(counter).toHaveTextContent('1')
        }, {timeout: 500})
    })

    test('test counter down', ()=> {
        render(<Counter />)
        const counter = screen.getByTestId('counter')
        const down = screen.getByTestId('down')

        expect(counter).toHaveTextContent('0')
        fireEvent.click(down)
        expect(counter.innerHTML).toMatch('-1')
    })

    test('test counter reset', ()=> {
        render(<Counter />)
        const counter = screen.getByTestId('counter')
        const down = screen.getByTestId('down')
        
        fireEvent.click(down)
        const reset = screen.getByTestId('reset')
        expect(reset).toBeInTheDocument()
        fireEvent.click(reset)
        expect(reset).not.toBeInTheDocument()
    })
})