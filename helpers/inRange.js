export default function inRange(x,start,end) {
    if(start > end){
        let temp = start
        start = end
        end = temp
    }
    return x >= start && x <= end
}