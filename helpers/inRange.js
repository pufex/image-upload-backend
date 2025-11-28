export default function inRange(x,start,end) {
    if(start > end){
        let temp = start
        start = end
        end = temp
    }

    if(x >= start && x <= end){
        return true
    }else{
        return false
    }
}