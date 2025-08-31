import {NavLink, Outlet} from "react-router-dom";
import {Paths} from "../../utils/paths.ts";


const Layout = () => {
    return (
        <div>
            <nav>
                <ul className={"nav-list"}>
                    <li>
                        <NavLink to={Paths.HOME} >Home</NavLink>
                    </li>
                    <li>
                        <NavLink to={Paths.CART}>ShoppingCart</NavLink>
                    </li>
                    <li>
                        <NavLink to={Paths.CUSTOMERS}>Customers</NavLink>
                    </li>
                    <li>
                        <NavLink to={Paths.ORDERS}>Orders</NavLink>
                    </li>
                    <li>
                        <NavLink to={Paths.PRODUCTS}>Products</NavLink>
                    </li>
                </ul>
            </nav>
            <Outlet/>
        </div>

    );
};

export default Layout;