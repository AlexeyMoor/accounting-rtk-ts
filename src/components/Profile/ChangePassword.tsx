import {useState} from "react";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {useChangePasswordMutation, useFetchUserQuery} from "../../features/api/accountApi.ts";
import {createToken} from "../../utils/constants.ts";
import {setToken} from "../../features/token/tokenSlice.ts";

interface ChangePasswordProps {
  close: () => void;
}

const ChangePassword = ({close}: ChangePasswordProps) => {
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const dispatch = useAppDispatch();
  const [changePassword] = useChangePasswordMutation();
  const token = useAppSelector(state => state.token);
  const {data} = useFetchUserQuery(token);


  const handleClickSave = async () => {
    if (newPassword == confirmNewPassword) {
      const token = createToken(data!.login, oldPassword);
      try {
        await changePassword({newPassword, token}).unwrap();
        dispatch(setToken(createToken(data!.login, newPassword)));
        console.log('Password changed successfull!');
      } catch (error) {
        console.log(`Change password error: ${error}`);
      }
      close();
    } else {
      alert('New passwords do not match!');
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