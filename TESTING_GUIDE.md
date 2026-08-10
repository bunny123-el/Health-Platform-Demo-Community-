# 🧪 Hospital Approval System - Quick Test Guide

## Prerequisites
Make sure both servers are running:
```bash
# Terminal 1: Frontend
npm run dev

# Terminal 2: Backend
cd server
npm run dev

# OR run both together:
npm run dev:all
```

---

## 🎯 Quick Test Steps

### Test 1: Book an Appointment (Patient)
1. Open http://localhost:5173
2. Click **"Patient Section"** (green card)
3. Click **"Book Appointment"**
4. Fill in the form:
   - Doctor: Select any doctor
   - Date: Pick a future date
   - Time: Select a time slot
   - Consultation Type: Select any type
   - Reason: Enter "Testing hospital approval"
5. Click **"Confirm Booking"**
6. ✅ You should see "Booking Confirmed" message

**What happened behind the scenes:**
- Appointment created with `status: 'confirmed'`
- `hospitalApprovalStatus: 'pending'` (default)

---

### Test 2: Check Doctor Section (Should NOT see it yet)
1. Go back to home (click "Health Platform" logo)
2. Click **"Doctor Section"** (purple card)
3. ❌ The appointment you just booked should **NOT appear** here
4. This is correct! It needs hospital approval first.

---

### Test 3: Approve in Hospital Dashboard
1. Go back to home
2. Click **"Hospital Admin"** (pink card) - **NEW!**
3. You should see the Hospital Admin Dashboard
4. Check the statistics:
   - **Pending Review**: Should show 1 (or more)
   - **Approved**: 0
   - **Rejected**: 0
5. In the **"Pending"** tab, you should see your appointment
6. Review the details:
   - Patient name
   - Date and time
   - Doctor
   - Reason
7. Click **"✅ Approve"** button
8. Optional: Add approval notes when prompted
9. ✅ You should see "Appointment approved!" message
10. The appointment should move to the **"Approved"** tab

---

### Test 4: Check Doctor Section Again (Should see it now!)
1. Go back to home
2. Click **"Doctor Section"** (purple card)
3. ✅ Now the appointment **SHOULD appear** in the list!
4. The doctor can now:
   - View patient details
   - Add prescription
   - Complete the appointment

---

### Test 5: Test Rejection Flow
1. Book another appointment (repeat Test 1)
2. Go to Hospital Admin dashboard
3. Click **"❌ Reject"** button on the new appointment
4. Enter a rejection reason (e.g., "Duplicate booking")
5. Optional: Add notes
6. ✅ Appointment moves to **"Rejected"** tab
7. Go to Doctor Section
8. ❌ Rejected appointment should **NOT appear**

---

## 🎨 What to Look For

### Hospital Dashboard Features:
- ✅ Three colored stat cards (Yellow, Green, Red)
- ✅ Three tabs: Pending, Approved, Rejected
- ✅ Appointment cards with colored left border:
  - Yellow border = Pending
  - Green border = Approved
  - Red border = Rejected
- ✅ Approve/Reject buttons on pending appointments
- ✅ Review history shown on approved/rejected appointments

### Doctor Section:
- ✅ Only shows approved appointments
- ✅ No pending appointments visible
- ✅ No rejected appointments visible
- ✅ Everything else works normally

---

## 🐛 Troubleshooting

### "No pending appointments to review"
- Make sure you booked an appointment first
- Check if the backend server is running
- Open browser console (F12) and check for errors

### Appointment not appearing in Doctor section after approval
- Refresh the Doctor Appointments page
- Check browser console for errors
- Verify the appointment status in Hospital Dashboard → Approved tab

### Backend errors
- Make sure MongoDB is running
- Check server terminal for error messages
- Verify `.env` file in server folder has correct DATABASE settings

### Frontend errors
- Check browser console (F12)
- Make sure you're on http://localhost:5173
- Try hard refresh (Ctrl + Shift + R)

---

## 📊 Database Check (Optional)

If you want to verify in the database:

```javascript
// In MongoDB shell or Compass
db.appointments.find({}).pretty()

// Check fields:
// - hospitalApprovalStatus: 'pending' | 'approved' | 'rejected'
// - hospitalReviewedBy: 'Hospital Admin'
// - hospitalReviewedAt: Date
// - hospitalNotes: 'Approved by hospital'
// - rejectionReason: 'Reason text' (if rejected)
```

---

## ✅ Success Criteria

You've successfully tested the system if:
1. ✅ Patient can book appointments
2. ✅ Appointments appear in Hospital Dashboard as "Pending"
3. ✅ Hospital admin can approve/reject
4. ✅ Approved appointments appear in Doctor section
5. ✅ Rejected appointments do NOT appear in Doctor section
6. ✅ All existing features still work (Patient, School, Bots)

---

## 🎉 Congratulations!

If all tests pass, your Hospital Approval System is working perfectly! 

**Next steps:**
- Use it in your workflow
- Customize the approval logic if needed
- Add email notifications (future enhancement)
- Add patient status view (future enhancement)

---

## 📞 Need Help?

Common issues and solutions:

1. **Server not starting**: Check if port 3000 is already in use
2. **Frontend not loading**: Check if port 5173 is available
3. **Database errors**: Verify MongoDB connection string in server/.env
4. **Components not found**: Make sure all files were created correctly

Happy testing! 🚀
