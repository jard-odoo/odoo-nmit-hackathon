import React from 'react'
import { Metadata } from 'next'
import { getMyOrders } from '@/lib/actions/order.actions'
import { formartCurrency,formatDateTime,formatId } from '@/lib/utils'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Pagination from '@/components/shared/pagination'
import { Package, Calendar, DollarSign, Truck } from 'lucide-react'

export const metadata:Metadata={
    title:'Previous Purchases'
}

const OrdersPage = async(props:{
    searchParams:Promise<{page:string}>
}) => {
    const {page}= await props.searchParams;
    const orders= await getMyOrders({
        page:Number(page)|| 1
    })

    if (orders.data.length === 0) {
        return (
            <div className="space-y-2">
                <h2 className="h2-bold">Previous Purchases</h2>
                <div className="text-center py-12">
                    <Package className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                    <h3 className="text-lg font-semibold mb-2">No purchases yet</h3>
                    <p className="text-muted-foreground">When you buy items, they'll appear here.</p>
                </div>
            </div>
        )
    }

    return (
        <div className='space-y-4'>
            <h2 className='h2-bold'>Previous Purchases</h2>
            <p className="text-sm text-muted-foreground">
                {orders.data.length} order{orders.data.length !== 1 ? 's' : ''} found
            </p>
            
            <div className="grid gap-4">
                {orders.data.map((order)=>(
                    <Card key={order.id} className="hover:shadow-md transition-shadow">
                        <CardHeader className="pb-3">
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="text-lg">Order #{formatId(order.id)}</CardTitle>
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                                        <Calendar className="w-4 h-4" />
                                        {formatDateTime(order.createAt).dateTime}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="flex items-center gap-1 text-lg font-semibold">
                                        <DollarSign className="w-4 h-4" />
                                        {formartCurrency(order.totalPrice)}
                                    </div>
                                    <div className="flex gap-2 mt-2">
                                        <Badge variant={order.isPaid ? "default" : "destructive"} className="text-xs">
                                            {order.isPaid ? 'Paid' : 'Unpaid'}
                                        </Badge>
                                        <Badge variant={order.isDelivered ? "default" : "secondary"} className="text-xs">
                                            {order.isDelivered ? 'Delivered' : 'Pending'}
                                        </Badge>
                                    </div>
                                </div>
                            </div>
                        </CardHeader>
                        
                        <CardContent className="pt-0">
                            <div className="space-y-3">
                                {/* Order Items Preview */}
                                <div>
                                    <p className="text-sm font-medium mb-2">
                                        {order.orderitems.length} item{order.orderitems.length !== 1 ? 's' : ''}
                                    </p>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {order.orderitems.slice(0, 2).map((item, index) => (
                                            <div key={index} className="flex items-center gap-2 text-sm">
                                                <div className="w-10 h-10 bg-muted rounded flex items-center justify-center">
                                                    <Package className="w-4 h-4" />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="truncate font-medium">{item.name}</p>
                                                    <p className="text-muted-foreground">Qty: {item.qty}</p>
                                                </div>
                                            </div>
                                        ))}
                                        {order.orderitems.length > 2 && (
                                            <div className="text-sm text-muted-foreground">
                                                +{order.orderitems.length - 2} more items
                                            </div>
                                        )}
                                    </div>
                                </div>
                                
                                {/* Status Information */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t">
                                    <div className="space-y-1">
                                        <p className="text-xs font-medium text-muted-foreground">Payment Status</p>
                                        <p className="text-sm">
                                            {order.isPaid && order.paidAt 
                                                ? `Paid on ${formatDateTime(order.paidAt).dateOnly}` 
                                                : 'Payment pending'
                                            }
                                        </p>
                                    </div>
                                    <div className="space-y-1">
                                        <p className="text-xs font-medium text-muted-foreground">Delivery Status</p>
                                        <div className="flex items-center gap-1">
                                            <Truck className="w-3 h-3" />
                                            <p className="text-sm">
                                                {order.isDelivered && order.deliveredAt 
                                                    ? `Delivered on ${formatDateTime(order.deliveredAt).dateOnly}` 
                                                    : 'Not delivered yet'
                                                }
                                            </p>
                                        </div>
                                    </div>
                                </div>
                                
                                {/* Action Button */}
                                <div className="pt-2">
                                    <Link 
                                        href={`/order/${order.id}`}
                                        className="inline-flex items-center px-3 py-2 text-sm font-medium text-primary border border-primary rounded-md hover:bg-primary hover:text-primary-foreground transition-colors"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
            
            {orders.totalPages>1 &&(
                <Pagination 
                    page={Number(page)|| 1}
                    totalPages={orders?.totalPages}
                />
            )}
        </div>
    )
}

export default OrdersPage