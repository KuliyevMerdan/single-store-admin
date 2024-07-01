//let HOST =  `http://192.168.77.255:8888`
let HOST = `https://sma.tmstart.live:8888`
let HOST_IMAGE = `https://sma.tmstart.live`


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

export async function fetchAllShopData(tenantId: number, token: string) {
    const response = await fetch(`${HOST}/shop/getall/${tenantId}`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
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
//Product api Requests
export async function fetchProductsPage(shopId: string, pageNum: number = 1, filterParams: undefined | string = '', sortParams: string | undefined = ''){

    // let pageUrl = `https://dummyjson.com/products?limit=5&skip=${5*(pageNum-1)}`
    let pageUrl = HOST + `/product/getlistbyshop/${shopId}?offset=${10*(pageNum-1)}&limit=10&sortBy=${sortParams.includes('price') ? 'price' : 'id'}&sortOrder=${sortParams.includes('desc') ? 'desc' : 'asc'}`
    
    // let categoryUrl = url + `/category/${filterParams}?limit=10&skip=${10*(pageNum-1)}`
    let categoryUrl = HOST + `/product/getlist/${filterParams}?limit=10&offset=${10*(pageNum-1)}&sortBy=${sortParams.includes('price') ? 'price' : 'id'}&sortOrder=${sortParams.includes('desc') ? 'desc' : 'asc'}`

    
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
        // throw new Error(`Error updating cart: ${response.statusText}`)
        return 'error'
    } else if(response.ok){
        const data = await response.json()
        console.log(response)
        return data
    }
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
    const data = await response.json()
    console.log(response)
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

export const deleteCategory = async (categoryId: number, token: any) => {
    const response = await fetch(`${HOST}/category/delete/${categoryId}`, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        }
    })
    if(!response.ok){
        return 'error'
    } else if(response.ok){
        const data = await response
        console.log(response)
        return data
    }
}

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

export const fetchShopInfo = async (shopId: any) => {
    const response = await fetch(`${HOST}/shop/get/${shopId}`)
    if(!response.ok){
        throw new Error(`Error updating cart: ${response.statusText}`)
    }
    const data = await response.json()
    console.log(response)
    return data
}

//image get
export const imageUrl = `${HOST_IMAGE}/minio/`;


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
    const response = await fetch(`${HOST}/order/getList/item/${orderId}`, {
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
    const response = await fetch(`${HOST}/order/accept/${orderId}`, {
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