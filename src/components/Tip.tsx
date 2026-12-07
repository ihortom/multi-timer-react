import { useEffect, useRef } from 'react';
import type { ReactElement } from 'react';
import type { Placement, PopperRef } from 'react-bootstrap/types';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';


// Wraps a single element with a styled tooltip (native `title` tooltips are unreliable in Electron)
const Tip = ({text, placement = 'bottom', children}:
    {text: string, placement?: Placement, children: ReactElement}) => {

    // The text can change while the tooltip is open (e.g. Delete -> Confirm deletion).
    // Popper only recalculates on its own for scroll/resize, so the tooltip would keep its old
    // position and the arrow would point at the wrong spot. Ask it to update when the text changes.
    const popperRef = useRef<PopperRef | null>(null);
    useEffect(() => {
        popperRef.current?.scheduleUpdate?.();
    }, [text]);

    return (
        <OverlayTrigger
            placement={placement}
            delay={{ show: 400, hide: 0 }}
            popperConfig={{
                modifiers: [
                    // keep the tooltip inside the (narrow) app window
                    { name: 'preventOverflow', options: { padding: 4 } },
                ],
            }}
            overlay={(props) => {
                popperRef.current = props.popper ?? null;
                return <Tooltip {...props}>{text}</Tooltip>;
            }}
        >
            {children}
        </OverlayTrigger>
    );
};

export default Tip;
