import {useState} from "react";
import {useAppDispatch} from "../../app/hooks.ts";
import {changePassword} from "../../features/api/accountApi.ts";

interface ChangePasswordProps {
  close: () => void;
}

const ChangePassword = ({close}: ChangePasswordProps) => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const dispatch = useAppDispatch();


  const handleClickSave = () => {
    if (newPassword == confirmNewPassword) {
      dispatch(changePassword({newPassword, oldPassword}));
      close();
    } else {
      alert('New passwords do not match');
    }
  }

  const handleClickClear = () => {
    setOldPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
  }

  return (
    <>
      <label>Old Password:
        <input
          type='password'
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
        />
      </label>

      <label>New Password:
        <input
          type='password'
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />
      </label>

      <label>Confirm New Password:
        <input
          type='password'
          value={confirmNewPassword}
          onChange={(e) => setConfirmNewPassword(e.target.value)}
        />
      </label>

      <button onClick={handleClickSave}>Save and Close</button>
      <button onClick={close}>Close without Save</button>
      <button onClick={handleClickClear}>Clear</button>
    </>
  );
};

export default ChangePassword;