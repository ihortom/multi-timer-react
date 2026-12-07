import { useState, useEffect } from 'react';
import type { JSX } from 'react';
import Button from 'react-bootstrap/Button';
import OverlayTrigger from 'react-bootstrap/OverlayTrigger';
import Tooltip from 'react-bootstrap/Tooltip';


export type MenuItemProps = {
    menuItem: {
        id: number,
        text: JSX.Element,
        title: string,
        pressed: boolean,
        togglable: boolean,
        disabled: boolean,
    },
    events: {
        onClick: (id: number) => void,
        addTimer: (timer: NewTimerProps) => void,
        cancelDelete: () => void,
        onSettingsUpdate: (preferences: Preferences) => void,
        onHideInactiveTimers: (ids: string[]) => void,
    }
};


const MenuItem = ({menuItem, events}: MenuItemProps) => {

    const [hide, pressHide] = useState(false);

    useEffect(() => {
        if (hide) {
            const inactiveTimers = document.getElementsByClassName("time inactive")
            const inactiveTimersIDs = [];
            for (let i=0; i < inactiveTimers.length; i++) {
                inactiveTimersIDs.push(inactiveTimers[i].id.substring(5));
            }
            events.onHideInactiveTimers(inactiveTimersIDs);
            window.electron.updateBadge('');
        }
        else {
            events.onHideInactiveTimers([]);
        }
    }, [hide]);

    return (
        <OverlayTrigger
            placement="bottom"
            delay={{ show: 400, hide: 0 }}
            overlay={<Tooltip id={`menu-tooltip-${menuItem.id}`}>{menuItem.title}</Tooltip>}
        >
        <Button size="lg"
            disabled={menuItem.disabled} 
            aria-label={menuItem.title}
            variant={`${menuItem.pressed && menuItem.togglable ? 'info' : 'light' }`}
            onClick={() => {
                events.onClick(menuItem.id);
                if (menuItem.id === 1) {    // add timer
                    events.addTimer({
                        name: '',
                        note: '',
                        alarm: false,
                        dragged: false,
                        visible: true,
                    });
                }
                if (menuItem.id === 2) {   // stop all timers
                    const stopButtons = document.getElementsByClassName("stop-timer");
                    for (let i=0; i < stopButtons.length; i++) {
                        const stopButton = stopButtons[i] as HTMLElement;
                        stopButton.click();
                    }
                }
                if (menuItem.id === 4) {   // hide inactive timers
                    pressHide(!hide);
                }
            }}
            onPointerLeave={() => {
                if (menuItem.id === 3) {
                    events.cancelDelete();
                }
            }}
            aria-controls={menuItem.id === 4 ? "about" : "settings"}
            aria-expanded={`${[5,6].includes(menuItem.id) && menuItem.pressed}`}
        >
            {menuItem.text}
        </Button>
        </OverlayTrigger>
    );
};

export default MenuItem;
