import { Logo, FormRow } from '../components';
import Wrapper from '../assets/wrappers/RegisterAndLoginPage';
import { Link } from 'react-router-dom';

const Register = () => {
  return (
    <Wrapper>
      <form className='form'>
        <Logo />
        <h4>Register</h4>
        <FormRow type='text' name='name' defaultValue='Moshe'/>
        <FormRow type='text' name='lastName' labelText='last name' defaultValue='Cohen'/>
        <FormRow type='text' name='location' defaultValue='Eretz'/>
        <FormRow type='email' name='email' defaultValue='moshe@gmail.com'/>

        <FormRow type='password' name='password' defaultValue='sod12345' />

        <button type='submit' className='btn btn-block'>
          submit
        </button>
        <p>
          Already a member?
          <Link to='/login' className='member-btn'>
            Login
          </Link>
        </p>
      </form>
    </Wrapper>
  );
};
export default Register;
