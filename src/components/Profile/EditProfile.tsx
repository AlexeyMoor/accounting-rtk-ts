import {useState} from "react";
import {useAppSelector} from "../../app/hooks.ts";
import {useFetchUserQuery, useUpdateUserMutation} from "../../features/api/accountApi.ts";


interface EditProfileProps {
  close: () => void;
}

const EditProfile = ({close}: EditProfileProps) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [updateUser] = useUpdateUserMutation();
  const token = useAppSelector(state => state.token);
  const {data} = useFetchUserQuery(token);

  const handleClickSave = async () => {
    try {
      await updateUser({userData: {firstName, lastName}, token, login: data!.login});
      console.log('User profile updated successfully');
    } catch (error) {
      console.log(`Update profile error: ${error}`);
    }
    close();
  }

  const handleClickClear = () => {
    setFirstName('');
    setLastName('');
  }

  return (
    <>
      <label>First Name:
        <input
          type='text'
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
      </label>

      <label>Last Name:
        <input
          type='text'
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
      </label>

      <button onClick={handleClickSave}>Save and Close</button>
      <button onClick={close}>Close without Save</button>
      <button onClick={handleClickClear}>Clear</button>
    </>
  );
};

export default EditProfile;