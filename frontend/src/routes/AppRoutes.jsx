import { BrowserRouter, Routes, Route } from "react-router-dom";


import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import BrowseItems from "../pages/BrowseItems";
import AddItem from "../pages/AddItem";
import MyItems from "../pages/MyItems";
import Profile from "../pages/Profile";
import BorrowHistory from "../pages/BorrowHistory";
import Notifications from "../pages/Notifications";
import ItemDetails from "../pages/ItemDetails";
import NotFound from "../pages/NotFound";

import ReceivedRequests from "../pages/ReceivedRequests";
import ProtectedRoute from "../components/ProtectedRoute";
import Layout from "../components/Layout";
import MyRequests from "../pages/MyRequests";

function AppRoutes(){


return (

<BrowserRouter>


<Routes>


{/* Public Routes */}

<Route path="/" element={<Login/>}/>

<Route path="/login" element={<Login/>}/>

<Route path="/register" element={<Register/>}/>



{/* Protected Routes */}

<Route
path="/my-requests"
element={
<ProtectedRoute>
<Layout>
<MyRequests/>
</Layout>
</ProtectedRoute>
}
/>
<Route

path="/dashboard"

element={

<ProtectedRoute>

<Layout>

<Dashboard/>

</Layout>

</ProtectedRoute>

}

/>


<Route
path="/received-requests"
element={
<ProtectedRoute>
<Layout>
<ReceivedRequests/>
</Layout>
</ProtectedRoute>
}
/>
<Route

path="/browse"

element={

<ProtectedRoute>

<Layout>

<BrowseItems/>

</Layout>

</ProtectedRoute>

}

/>



<Route

path="/add-item"

element={

<ProtectedRoute>

<Layout>

<AddItem/>

</Layout>

</ProtectedRoute>

}

/>



<Route

path="/my-items"

element={

<ProtectedRoute>

<Layout>

<MyItems/>

</Layout>

</ProtectedRoute>

}

/>



<Route

path="/profile"

element={

<ProtectedRoute>

<Layout>

<Profile/>

</Layout>

</ProtectedRoute>

}

/>



<Route

path="/history"

element={

<ProtectedRoute>

<Layout>

<BorrowHistory/>

</Layout>

</ProtectedRoute>

}

/>



<Route

path="/notifications"

element={

<ProtectedRoute>

<Layout>

<Notifications/>

</Layout>

</ProtectedRoute>

}

/>



<Route

path="/item/:id"

element={

<ProtectedRoute>

<Layout>

<ItemDetails/>

</Layout>

</ProtectedRoute>

}

/>



<Route path="*" element={<NotFound/>}/>



</Routes>


</BrowserRouter>

);


}


export default AppRoutes;