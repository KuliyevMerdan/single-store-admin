//let HOST =  `http://192.168.77.255:8888`
let HOST = `https://sma.tmstart.live:8888`

//Product api Requests
export async function fetchProductsPage(tenant: string = '1', pageNum: number = 1, filterParams: undefined | string = '', sortParams: string | undefined = ''){

    // let pageUrl = `https://dummyjson.com/products?limit=5&skip=${5*(pageNum-1)}`
    let pageUrl = HOST + `/product/getlistbyshop/${tenant}?offset=${10*(pageNum-1)}&limit=10&sortBy=${sortParams.includes('price') ? 'price' : 'id'}&sortOrder=${sortParams.includes('desc') ? 'desc' : 'asc'}`
    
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
            throw new Error(`Error fetching products: ${response.statusText}`);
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
        throw new Error(`Error updating cart: ${response.statusText}`)
    }
    const data = await response.json()
    console.log(response)
    return data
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

//Category api Requests
export const fetchCategories = async (tenant: string = '1') => {
    const response = await fetch(`${HOST}/category/getall/${tenant}`)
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

export const updateCategory = async (categoryId: any, formData: {name: string}, token: any) => {
    const response = await fetch(`${HOST}/category/update/${categoryId}`, {
        method: 'PATCH',
        headers: {
            'Authorization': `Bearer ${token}`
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

//Shop api Requests
export const updateShop = async (shopId: any, formData: any, token: any) => {
    const response = await fetch(`${HOST}/shop/update/${shopId}`, {
        method: 'PATCH',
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
export const imageUrl = `${HOST}/static/`;


//Order api Requests
export const fetchOrderList = async (token: any, shopId: any)=> {
     const response = await fetch(`${HOST}/order/getlist/${shopId}`, {
        method: 'GET',
        headers: { Authorization: `Bearer ${token}`  
    },
      });
      if (!response.ok) {
        throw new Error(`Error fetching products: ${response.statusText}`);
      }
      const data = await response.json();
       return data
}

export const fetchOrderItemsList = async (token: any, orderId: any)=> {
    const response = await fetch(`${HOST}/order/getList/item/${orderId}`, {
       method: 'GET',
       headers: { Authorization: `Bearer ${token}`  
   },
     });
     if (!response.ok) {
       throw new Error(`Error fetching order getlist item: ${response.statusText}`);
     }
     const data = await response.json();
      return data
}

export const acceptOrder = async (orderId: any, token: any) => {
    const response = await fetch(`${HOST}/order/accept/${orderId}`, {
        method: 'PATCH',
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

export const rejectOrder = async (orderId: any, token: any) => {
    const response = await fetch(`${HOST}/order/reject/${orderId}`, {
        method: 'PATCH',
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