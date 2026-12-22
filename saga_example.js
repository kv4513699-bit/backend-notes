// Saga Pattern - Orchestration Example - Kerala Trip
async function bookCab() { console.log("Cab Booked"); return true; }
async function bookFlight() { console.log("Flight Booked"); return true; }
async function bookHotel() { console.log("Hotel Failed - No Room"); return false; }

async function cancelCab() { console.log("Cab Cancelled - Rollback"); }
async function cancelFlight() { console.log("Flight Cancelled - Rollback"); }

async function sagaTrip() {
  if (!await bookCab()) return;
  if (!await bookFlight()) { await cancelCab(); return; }
  if (!await bookHotel()) { 
    await cancelFlight(); 
    await cancelCab(); 
    console.log("Saga Failed - All Rollback Done");
    return;
  }
  console.log("Trip Success!");
}
sagaTrip();
