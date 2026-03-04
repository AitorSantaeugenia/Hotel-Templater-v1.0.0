import { Route, Redirect } from 'react-router-dom';
import { useAuth } from '../context/auth.context';

const ProtectedAdminRoute = ({ component: Component, ...rest }) => {
    const { isAdmin, isLoading } = useAuth();

    if (isLoading) {
        return <div>Loading...</div>;
    }

    return (
        <Route
            {...rest}
            render={props =>
                isAdmin ? (
                    <Component {...props} />
                ) : (
                    <Redirect to="/" />
                )
            }
        />
    );
};

export default ProtectedAdminRoute; 