setTimeout(() => {
  let start=document.getElementById("start")
  start.remove()
}, 4000);
let totalbalance=document.getElementById("balance")
totalbalance.innerText=100000
let submitbtn=document.getElementById("submit")
submitbtn.addEventListener("click",function(e){
    e.preventDefault();
  
// transactionlist
  let transactionlist=document.getElementById("transactionList")
  let title=document.getElementById("title")
    let selecttype=document.getElementById("type")
 

  let amount=document.getElementById("amount");
    setTimeout(() => {
      title.value=""
      selecttype.value=""
      amount.value=""
      
    }, 2000);

    let object={
      title:title.value,
      amount:amount.value,
      selecttype:selecttype.value
    }
let data=JSON.parse(localStorage.getItem("transaction"))||[];
data.push(object)
localStorage.setItem("transaction",JSON.stringify(data))

  if(title.value.length===0 || amount.value<=0 || selecttype.value.toString().length==0){
    alert("the transaction should not thte empty")
    title.style.border="2px solid red"
    selecttype.style.border="2px solid red"
     amount.style.border="2px solid red"
    title.addEventListener("click",function(){
      title.style.border="1px solid #ccc"
    })
    selecttype.addEventListener("click",function(){
      selecttype.style.border="1px solid #ccc"
    })
     amount.addEventListener("click",function(){
      amount.style.border="1px solid #ccc"
    })
    return
  }else{
  
    let datetime=new Date();
    datetime.toLocaleTimeString()
    let hour=datetime.getHours()
    let minute=datetime.getMinutes()
    let time=hour+":  "+minute
    if(hour>12){
      time=hour+" : "+minute+" Pm"
 
    }else{
      time=hour+":"+minute+ "Am"
    }
   
       let listcard=document.getElementById("list-card")
    listcard.style.display="block"
     let tr=document.createElement('tr');
  let tdTitle=document.createElement('td');
  let tdAmount=document.createElement('td');
  let tdType=document.createElement('td');
  let tdtime=document.createElement("td")
  let tdclear=document.createElement("td")
  tdclear.innerText="Delete"
  tdclear.style.color="red"


  tdTitle.textContent=title.value;
  tdAmount.textContent=amount.value;
  tdType.textContent=selecttype.value
tdtime.textContent = datetime.toDateString() + " || " + time;




  if(selecttype.value=="income"){
    tdAmount.style.color="green"
    tr.style.background="lightgreen"
  }else{
    tdAmount.style.color="red"
    tr.style.background=" #e0938b"
  } let currentBalance = Number(totalbalance.innerText);
let amt = Number(amount.value);
tdclear.style.cursor="pointer"
tdclear.addEventListener("click", function () {
alert("❗ Are you sure you want to delete this transaction")
  let latestBalance = Number(totalbalance.innerText);
  let rowAmount = Number(tdAmount.textContent);
  let rowType = tdType.textContent;

  if (rowType === "income") {
    totalbalance.innerText = latestBalance - rowAmount;
  } else {
    totalbalance.innerText = latestBalance + rowAmount;
  }

  tr.remove();
});

let remain=Number(totalbalance.innerText)
if(remain<=0){
  alert("your blance is zero")
  return
}


if (selecttype.value === "income") {
  totalbalance.innerText = currentBalance + amt;
   showToast("💰 Money Credited to Bank Account", "income");
} else if (selecttype.value === "expense") {
  totalbalance.innerText = currentBalance - amt;
  showToast("💸 Money Debited from Bank Account", "expense");
}



tr.appendChild(tdTitle);
tr.appendChild(tdAmount);
tr.appendChild(tdType)
tr.appendChild(tdtime)
tr.appendChild(tdclear)


transactionlist.appendChild(tr)


}
})




function showToast(message, type) {
  let toast = document.getElementById("toast");

  toast.textContent = message;
  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.className = "toast";
  }, 5000); // hides after 3 seconds
}

// the pdf creation
let pdf = document.getElementById("pdf");

pdf.addEventListener("click", function () {
  let transactionlist = document.getElementById("transactionList");

  if (transactionlist.children.length === 0) {
    alert("No transactions to export");
    return;
  }

  const { jsPDF } = window.jspdf;
  let doc = new jsPDF();

  let y = 10;
  doc.text("Transaction History", 10, y);
  y += 10;

  [...transactionlist.children].forEach(row => {
    doc.text(row.innerText, 10, y);
    y += 10;
  });

  doc.save("transactions.pdf");
});
