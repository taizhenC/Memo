import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import DeleteIcon from "@mui/icons-material/Delete";
import IconButton from "@mui/material/IconButton";
import { memo, use } from "react";
import { useNavigate } from "react-router-dom";

function MemoListItem({ memoItem, deleteMemo }) {
  const processMemoBody =
    memoItem.body.length > 40
      ? memoItem.body.split(" ").slice(0, 10).join(" ") + "..."
      : memoItem.body;

  const navigate = useNavigate();
  return (
    <>
      <ListItem
        alignItems="flex-start"
        onClick={() => navigate(`/memo/${memoItem.id}`)}
        secondaryAction={
          <IconButton
            edge="end"
            aria-label="delete"
            onClick={(event) => {
              event.stopPropagation();
              deleteMemo(memoItem.id);
            }}
          >
            <DeleteIcon />
          </IconButton>
        }
      >
        <ListItemText
          primary={memoItem.title}
          secondary={
            <>
              {processMemoBody}
              {memoItem.dueDate && (
                <>
                  <br />
                  <span style={{ color: '#666', fontSize: '0.875rem' }}>
                    Due: {(() => {
                      const [year, month, day] = memoItem.dueDate.split('-');
                      return new Date(year, month - 1, day).toLocaleDateString();
                    })()}
                  </span>
                </>
              )}
            </>
          }
        />
      </ListItem>
      <Divider component="li" />
    </>
  );
}
export default MemoListItem;
