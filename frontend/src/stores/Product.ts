export interface Product{
    id: number,
    category: number, 
    duration: string,
    name: string,
    tour_code: string,
    departure: string,
    airline: string,
    hot: number,
    description: string,    
    image: string,
    standard: string,
    departure_dates: string[],
    price: number
}