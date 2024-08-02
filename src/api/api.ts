//let HOST =  `http://192.168.77.255:8888`
let HOST = `https://f0hhwrumehju.share.zrok.io`
//let HOST = `https://backend.localhost:8888`


export async function loginUser(token: string) {
    const response = await fetch(`${HOST}/user/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `${token}`
        }
    })
    if(!response.ok){
        return 'error'
    } else if(response.ok){
        const data = await response.json()
        console.log(response)
        return data
    }
}

export async function fetchShopData(userId: number, token: string) {
    try {
        const response = await fetch(`${HOST}/shop/get/${userId}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            // Check if response status is 400 Bad Request
            if (response.status === 400) {
                const errorText = await response.text();

                // Check if the response text is exactly "sql: no rows in result set"
                if (errorText === "sql: no rows in result set") {
                    // Handle the specific case where no rows are returned
                    console.error("No shop found for user.");
                    return { error: "NO_ROWS" }; // Return a specific error code or message
                }

                // Handle other types of bad request errors
                console.error("Bad request error:", errorText);
                return { error: "BAD_REQUEST", details: errorText };
            }

            // Handle other HTTP errors
            console.error("HTTP error:", response.status, response.statusText);
            return { error: "HTTP_ERROR", status: response.status };
        }

        const data = await response.json();
        console.log("Fetched shop data:", data);

        // Check if data is empty or invalid in other ways
        if (!data || !data.id) {
            console.error("Invalid shop data received.");
            return { error: "INVALID_DATA" }; // Return an error if data is invalid
        }

        return data; // Return the valid shop data
    } catch (error) {
        console.error("Error while fetching shop data:", error);
        return { error: "FETCH_ERROR" }; // Return an error code for fetch errors
    }
}


//Product api Requests
export async function fetchProductsPage(shopId: any, pageNum: number = 1, filterParams: undefined | string = '', sortParams: string | undefined = ''){

    // let pageUrl = `https://dummyjson.com/products?limit=5&skip=${5*(pageNum-1)}`
    let pageUrl = HOST + `/product/getlistbyshop/${shopId}?offset=${4*(pageNum-1)}&limit=4&sortBy=${sortParams.includes('price') ? 'price' : 'id'}&sortOrder=${sortParams.includes('desc') ? 'desc' : 'asc'}`
    
    // let categoryUrl = url + `/category/${filterParams}?limit=10&skip=${10*(pageNum-1)}`
    let categoryUrl = HOST + `/product/getlist/${filterParams}?limit=4&offset=${4*(pageNum-1)}&sortBy=${sortParams.includes('price') ? 'price' : 'id'}&sortOrder=${sortParams.includes('desc') ? 'desc' : 'asc'}`

    
    if(filterParams !== ''){
        const response = await fetch(categoryUrl)
        if (!response.ok) {
            throw new Error(`Error fetching products: ${response.statusText}`);
        }
        
        const data = await response.json();
        console.log(data)
        
        return data;
    } else if(filterParams === "") {
        const response = await fetch(pageUrl)
        if (!response.ok) {
            // throw new Error(`Error fetching products: ${response.statusText}`);
            return 'error'
        }
        
        const data = await response.json();
        console.log(data)

        return data ;
    }
}

export const updateProduct = async (productId: any, formData: any, token: any) => {
    const response = await fetch(`${HOST}/product/update/${productId}`, {
        method: 'PATCH',
        headers: {
            'Authorization': `Bearer ${token}`
        },
        body: formData
    })
    if(!response.ok){
        return 'error'
    } 
    return true
}

export const createProduct = async (formData: any, token: any) => {
    const response = await fetch(`${HOST}/product/create`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        },
        body: formData
    })
    if(!response.ok){
        throw new Error(`Error updating cart: ${response.statusText}`)
    }
    const data = await response.json()
    console.log(response)
    return data
}

export const deleteProduct = async (productId: any, token: any) => {
    const response = await fetch(`${HOST}/product/delete/${productId}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    })
    if(!response.ok){
        throw new Error(`Error updating cart: ${response.statusText}`)
    }
    return true
}

export const fetchProductById = async (productId:  any) => {
    const response =await fetch(`${HOST}/product/get/${productId}`, {
        method: 'GET',
    })
    if(!response.ok){
        throw new Error(`Error on geting product with id of ${productId}`)
    }
    const data = response.json()
    return data
} 

//Category api Requests
export const fetchCategories = async (shopId: number ) => {
    const response = await fetch(`${HOST}/category/getall/${shopId}`)
    if(!response.ok){
        throw new Error(`Error while getting category: ${response.statusText}`)
    }
    const data = await response.json()
    console.log(response)
    return data
}

export const createCategory = async (formData: {shopId: number, name: string}, token: any) => {
    const response = await fetch(`${HOST}/category/create`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    })
    if(!response.ok){
        throw new Error(`Error updating cart: ${response.statusText}`)
    }
    const data = await response.json()
    console.log(response)
    return data
}

export const updateCategory = async (categoryId: number, formData: {name: string, shopId: number}, token: string) => {
    const response = await fetch(`${HOST}/category/update/${categoryId}`, {
        method: 'PATCH',
        headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
    });

    if (!response.ok) {
        throw new Error(`Error updating category: ${response.statusText}`);
    }
    // Since there's no data returned on success, you can simply return true or some other indicator
    return true;
};

export const deleteCategory = async (categoryId: number, token: string) => {
    try {
        const response = await fetch(`${HOST}/category/delete/${categoryId}`, {
            method: 'DELETE',
            headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
            },
        });
    
        if (!response.ok) {
            // Parse and return the error message if available
            const errorData = await response.json();
            return { success: false, error: errorData.message || 'Failed to delete category' };
        }
    
        return { success: true };
        } catch (error) {
        console.error('Network error:', error);
        return { success: false, error: 'Network error occurred' };
        }
    };
    

//Shop api Requests
export const createShop = async (formData: any, token: any) => {
    const response = await fetch(`${HOST}/shop/create`, {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${token}`
        },
        body: formData
    })
    if(!response.ok){
        // throw new Error(`Error updating cart: ${response.statusText}`)
        return 'error'
    } else if(response.ok){
        const data = await response.json()
        console.log(response)
        return data
    }
}
export const updateShop = async (shopId: any, formData: any, token: any) => {
    const response = await fetch(`${HOST}/shop/update/${shopId}`, {
        method: 'PATCH',
        headers: {
            'Authorization': `Bearer ${token}`,
        },
        body: formData
    })
    if(!response.ok){
        throw new Error(`Error updating cart: ${response.statusText}`)
    }
    const data = response
    console.log(response)
    return data
}

// export const fetchShopInfo = async (shopId: any) => {
//     const response = await fetch(`${HOST}/shop/get/${shopId}`)
//     if(!response.ok){
//         throw new Error(`Error updating cart: ${response.statusText}`)
//     }
//     const data = await response.json()
//     console.log(response)
//     return data
// }

//image get
export const imageUrl = `${HOST}/static/`;


//Order api Requests
export const fetchOrderList = async (token: string, shopId: number) => {
    const response = await fetch(`${HOST}/order/getlist/${shopId}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) {
        throw new Error(`Error fetching products: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
}

export const fetchOrderItemsList = async (token: string, orderId: number) => {
    const response = await fetch(`${HOST}/order/getlist/item/${orderId}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) {
        throw new Error(`Error fetching order getlist item: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
}

export const acceptOrder = async (orderId: number, token: string) => {
    const response = await  fetch(`${HOST}/order/accept/${orderId}`, {
        method: 'PATCH',
        headers: {
        'Authorization': `Bearer ${token}`
        }
    });
    if (!response.ok) {
        throw new Error(`Error updating cart: ${response.statusText}`);
    }
    const data = await response.json();
    console.log(response);
    return data;
}

export const rejectOrder = async (orderId: number, token: string) => {
    const response = await fetch(`${HOST}/order/reject/${orderId}`, {
        method: 'PATCH',
        headers: {
        'Authorization': `Bearer ${token}`
        }
    });
    if (!response.ok) {
        throw new Error(`Error updating cart: ${response.statusText}`);
    }
    const data = await response.json();
    console.log(response);
    return data;
}

//Analytics api Requests

export const fetchProductPurchaseQuantity = async (token: string, shopId: number) => {
    const response = await fetch(`${HOST}/analytics/products/${shopId}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) {
        throw new Error(`Error fetching products: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
}

export const fetchOrderQuantity = async (token: string, shopId: number) => {
    const response = await fetch(`${HOST}/analytics/orders/${shopId}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) {
        throw new Error(`Error fetching products: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
}

export const fetchCustomersQuantity = async (token: string, shopId: number) => {
    const response = await fetch(`${HOST}/analytics/customers/${shopId}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}` },
    });
    if (!response.ok) {
        throw new Error(`Error fetching products: ${response.statusText}`);
    }
    const data = await response.json();
    return data;
}