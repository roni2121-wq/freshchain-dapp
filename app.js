let provider;
let signer;
let contract;

// CONTRACT ADDRESS
const contractAddress = "0x686a63A3bb2243f6Bf5cDc34676e61BE69ba2539";

// ABI
const abi = [
  "function registerProducer(address)",
  "function registerTransporter(address)",
  "function registerDistributor(address)",
  "function registerRetailer(address)",
  "function createBatch(uint256,string,uint256)",
  "function addSensorData(uint256,int256,int256,string)",
  "function markAsArrived(uint256,bool)",
  "function transferOwnership(uint256,address)"
];

// CONNECT METAMASK
document.getElementById("connectBtn").onclick = async () => {
  if (!window.ethereum) {
    alert("MetaMask not installed");
    return;
  }

  provider = new ethers.providers.Web3Provider(window.ethereum);
  await provider.send("eth_requestAccounts", []);
  signer = provider.getSigner();
  contract = new ethers.Contract(contractAddress, abi, signer);

  const address = await signer.getAddress();
  document.getElementById("walletStatus").innerText =
    "Wallet connected: " + address;
};

// ADMIN
async function registerProducer() {
  await tx(contract.registerProducer(getAddr()));
}
async function registerTransporter() {
  await tx(contract.registerTransporter(getAddr()));
}
async function registerDistributor() {
  await tx(contract.registerDistributor(getAddr()));
}
async function registerRetailer() {
  await tx(contract.registerRetailer(getAddr()));
}

// PRODUCER
async function createBatch() {
  await tx(contract.createBatch(
    batchId.value,
    productName.value,
    quantity.value
  ));
}

// SENSOR
async function addSensorData() {
  await tx(contract.addSensorData(
    sensorBatchId.value,
    temperature.value,
    humidity.value,
    location.value
  ));
}

// DISTRIBUTOR
async function markAsArrived() {
  await tx(contract.markAsArrived(
    arrivedBatchId.value,
    inspection.value === "true"
  ));
}

// TRANSFER
async function transferOwnership() {
  await tx(contract.transferOwnership(
    transferBatchId.value,
    newOwner.value
  ));
}

// HELPERS
function getAddr() {
  return roleAddress.value;
}

async function tx(promise) {
  try {
    const t = await promise;
    await t.wait();
    alert("Transaction successful");
  } catch (e) {
    console.error(e);
    alert("Transaction failed (check role / account)");
  }
}

/* ======================
   ✅ QR CODE FUNCTION
   ====================== */
function generateQR() {
  const batchId = document.getElementById("qrBatchId").value;
  const qrDiv = document.getElementById("qrcode");

  qrDiv.innerHTML = "";

  if (!batchId) {
    alert("Please enter Batch ID");
    return;
  }

  new QRCode(qrDiv, {
    text: `FreshChain | Batch ID: ${batchId}`,
    width: 200,
    height: 200
  });
}
