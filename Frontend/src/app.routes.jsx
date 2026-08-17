import {BrowserRouter , Routes ,Route} from 'react-router'
import Login from './Features/auth/pages/login';
import Register from './Features/auth/pages/register';

function AppRoutes () {
    return (
        <BrowserRouter>
        <Routes>
            <Route path = "/login" element = {<Login/>}/>
            <Route path = "/register" element = {<Register/>}/>
        </Routes>
        </BrowserRouter>
    )
}
export default  AppRoutes;