import React, { useState } from 'react'
import useSWR from 'swr'
import fetcher from '../../util/fetcher'
import {Pagination, Skeleton} from 'antd'
import moment from 'moment'

const Orders = () => {
    const [page,setPage] = useState(1)
    const [limit,setLimit] = useState(6)
    const {data,error,isLoading} = useSWR(`/order?${page}&${limit}`,fetcher)
    console.log("orders data",data);

    if(isLoading)
        return <Skeleton active/>

    if(error)
        return <p className='text-rose-600'>{error.message}</p>

    const onPaginate = (PageNum)=>{
        setPage(PageNum)
    }
  return (
    <div>
        <table className='w-full mb-4'>
            <tr className='text-left bg-indigo-500 text-white'>
                <th className='py-3 pl-3'>Id</th>
                <th>Customer`s name</th>
                <th>Email</th>
                <th>Mobile</th>
                <th>Ebook</th>
                <th>Price</th>
                <th>Discount</th>
                <th>Date</th>
                <th>Status</th>
            </tr>
            {
                data.data.map((item,index)=>(
                   <tr key={index} className='border-b'>
                      <td className='py-2.5 pl-3'>{item._id}</td>
                      <td>{item.user?.fullname}</td>
                      <td>{item.user?.email}</td>
                      <td>{item.user?.mobile}</td>
                      <td>{item.ebook.title}</td>
                      <td>{item.amount}</td>
                      <td>{item.discount}</td>
                      <td>{moment(item.createdAt).format('DD-MM-YYY, hh:mm A')}</td>
                      <td>{item.status=== "success" ? <button>{item.status}</button> : <button>{item.status}</button>} </td>
                   </tr>
                ))
            }
        </table>
        <div className='flex justify-end'>
            {
                data &&
                <Pagination
                current={page}
                total={data.total}
                onChange={onPaginate}
                />
            }
        </div>
    </div>
  )
}

export default Orders