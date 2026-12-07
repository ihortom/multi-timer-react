import Button from 'react-bootstrap/Button';
import Collapse from 'react-bootstrap/Collapse';
import Tip from './Tip';
import { 
    GoBook as BookIcon,
    GoPencil as EditIcon,
    GoX as XmarkIcon,
    GoTrash as TrashIcon,
} from 'react-icons/go';


type NoteProps = {
    timer: TimerStateProps,
    time: string,
    open: boolean,
    readMode: boolean,
    openNote: () => void,
    addNote: (id: string, note: string) => void,
    readNote: () => void,
};


const Note = ({timer, time, open, readMode, openNote, readNote, addNote}: NoteProps) => {
    
    return (
        <Collapse in={open} timeout={0}
            onExit={() => addNote(timer.id, (document.getElementById(`note-text-${timer.id}`) as HTMLInputElement).value)}>
            <div id={`note-${timer.id}`} className="timer-note">
                <h6><span className="time active">{`${time}`}</span>
                    <Tip text="Close note"><Button className="close rounded-circle" variant="light"
                        aria-label="Close note"
                        onClick={() => openNote()}><XmarkIcon /></Button></Tip>
                    <Tip text={readMode ? 'Switch to write mode' : 'Switch to read mode'}><Button className="book rounded-circle" variant="light"
                        aria-label={readMode ? 'Switch to write mode' : 'Switch to read mode'}
                        onClick={() => readNote()}>
                            {readMode ? <EditIcon /> : <BookIcon />}
                    </Button></Tip>
                    <Tip text="Delete note"><Button className="trash rounded-circle" variant="light"
                        aria-label="Delete note"
                        onClick={() => {
                            // Leave read mode first, otherwise the rendered (read-only) copy of the old note stays in the DOM
                            if (readMode) readNote();
                            (document.getElementById(`note-text-${timer.id}`) as HTMLInputElement).value = '';
                            addNote(timer.id, '');
                            openNote()}
                        }><TrashIcon /></Button></Tip>
                    <span className="name">
                        {
                            timer.name.length == 0 ? "Note" : 
                            timer.name.length > 30 ? timer.name.substring(0,30) + '...' : timer.name
                        }
                    </span>{' '}
                </h6>
                <textarea id={`note-text-${timer.id}`}
                    onChange={() => addNote(timer.id, (document.getElementById(`note-text-${timer.id}`) as HTMLInputElement).value)}
                    style={readMode ? {display: 'none'} : {display: 'box'}}
                    defaultValue={`${timer.note.length > 0 ? timer.note : ""}`}>
                </textarea>
            </div>
        </Collapse>
    );
};

export default Note;
