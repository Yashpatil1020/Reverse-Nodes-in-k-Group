var reverseKGroup = function(head, k) {
    if(head===null || k===1){
        return head;
    }
    let dummy= new ListNode(0);
    dummy.next=head;
    let prevGroup=dummy;
    while(true){
        let kth= prevGroup;
        for(let i=0; i<k && kth !== null; i++){
            kth=kth.next;
        }
        if(kth=== null){
            break;
        }
        let groupNext=kth.next;
        let prev=groupNext;
        let curr= prevGroup.next;
        while(curr !== groupNext){
            let next= curr.next;
            curr.next=prev;
            prev=curr;
            curr=next;
        }
        let temp=prevGroup.next;
        prevGroup.next=kth;
        prevGroup=temp;
    }
    return dummy.next;
};