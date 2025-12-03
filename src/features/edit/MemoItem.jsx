import Button from "@mui/material/Button";
import Fab from "@mui/material/Fab";
import TextField from "@mui/material/TextField";
import HomeFilledIcon from "@mui/icons-material/HomeFilled";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useLocalStorage } from "react-use";
import toast from "react-hot-toast";

function MemoItem() {
  const { memoId } = useParams();

  const [memoList, setMemoList] = useLocalStorage("memo-list", []);

  const currentMemoItem = memoList.find(
    (memo) => Number(memo.id) === Number(memoId)
  );

  const [title, setTitle] = useState(currentMemoItem?.title);
  const [content, setContent] = useState(currentMemoItem?.body);
  const [dueDate, setDueDate] = useState(currentMemoItem?.dueDate || "");

  const navigate = useNavigate();

  function updateMemoList() {
    const newMemoList = memoList.map((memo) => {
      if (Number(memo.id) === Number(memoId)) {
        return {
          ...memo,
          title: title,
          body: content,
          dueDate: dueDate,
        };
      }
      return memo;
    });
    setMemoList(newMemoList);
    toast("success", {
      icon: "👏",
    });
    navigate("/");
  }

  return (
    <form style={{ textAlign: "center" }}>
      <TextField
        id="outlined-basic"
        label="Title"
        variant="outlined"
        style={{ marginBottom: "10px" }}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <br />

      <TextField
        id="outlined-multiline-static"
        label="content"
        multiline
        rows={4}
        style={{ marginBottom: "10px" }}
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <br />
      <TextField
        id="due-date"
        label="Due Date"
        type="date"
        variant="outlined"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        InputLabelProps={{ shrink: true }}
        style={{ marginBottom: "10px" }}
      />
      <br />
      <Button variant="contained" onClick={updateMemoList}>
        Update
      </Button>

      <Fab
        color="primary"
        aria-label="add"
        style={{
          position: "absolute",
          bottom: 80,
          right: 45,
        }}
        onClick={() => navigate("/")}
      >
        <HomeFilledIcon />
      </Fab>
    </form>
  );
}
export default MemoItem;
