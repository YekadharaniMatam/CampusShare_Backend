import { useEffect, useState } from "react";

import {
    getMyRequests,
    returnItem
} from "../services/borrowRequestService";

function MyRequests() {

    const [requests, setRequests] = useState([]);

    const [loading, setLoading] = useState(true);

    useEffect(() => {

        fetchRequests();

    }, []);

    const fetchRequests = async () => {

        try {

            const data = await getMyRequests();

            setRequests(data);

        }

        catch (error) {

            console.log(error);

        }

        finally {

            setLoading(false);

        }

    };

    const handleReturn = async (id) => {

        try {

            await returnItem(id);

            alert("Item Returned Successfully");

            fetchRequests();

        }

        catch (error) {

            console.log(error);

            alert("Failed to return item");

        }

    };

    if (loading) {

        return <h2>Loading...</h2>;

    }

    return (

        <div className="browse-container">

            <h1>My Requests 📚</h1>

            {

                requests.length === 0 ?

                    <h3>No Requests Found</h3>

                    :

                    <div className="item-grid">

                        {

                            requests.map((request) => (

                                <div
                                    className="item-card"
                                    key={request.id}
                                >

                                    <h2>{request.itemName}</h2>

                                    <p>

                                        Status :

                                        {" "}

                                        {request.status}

                                    </p>

                                    <p>

                                        Requested On :

                                        {" "}

                                        {new Date(request.requestDate).toLocaleDateString()}

                                    </p>

                                    {

                                        request.status === "ACCEPTED" &&

                                        <button
                                            onClick={() => handleReturn(request.id)}
                                        >

                                            Return Item

                                        </button>

                                    }

                                </div>

                            ))

                        }

                    </div>

            }

        </div>

    );

}

export default MyRequests;