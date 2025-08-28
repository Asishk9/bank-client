import "./styles.css";
import { Route, Routes } from "react-router-dom";
import Loan from "./components/loan_components/customer_components/Loan";
import ViewLoans from "./components/loan_components/customer_components/ViewLoans";
import ViewLoanDetails from "./components/loan_components/customer_components/ViewLoanDetails";
import ManageLoansDashboard from "./components/loan_components/manager_components/ManageLoansDashboard";
import RepaymentPage from "./components/loan_components/customer_components/RepaymentPage";
import ManageLoan from "./components/loan_components/manager_components/ManageLoan";
import ApplyLoan from "./components/loan_components/customer_components/ApplyLoan";
import Login from "./components/auth_components/Login";
import GetDashboard from "./components/dashboard_componets/GetDashboard";
import Profile from "./components/user_components/Profile";
import BranchDetails from "./components/branch_components/BranchesDetails";
import AddBranch from "./components/branch_components/AddBranch";
import Register from "./components/user_components/Register";
import ForgetPassword from "./components/auth_components/ForgetPassword";
import UpdateProfile from "./components/user_components/UpdateProfile";
import AddAccount from "./components/account_components/AddAccount";
import AccountDetails from "./components/account_components/AccountDetails";
import TransactionDetails from "./components/transactions_components/TransactionDetails";
import ProtectedRoute from "./components/auth_components/ProtectedRoute";
import UpdateBranch from "./components/branch_components/UpdateBranch";
import ManageBankManagers from "./components/other_components/ManageBankManagers";
import ManageBankEmployees from "./components/other_components/ManageBankEmployees";
import ManageCustomers from "./components/other_components/ManageCustomers";
import RegisterCustomer from "./components/user_components/RegisterCustomer";
import FixedDeposit from "./components/fixedDeposit_components/FixedDeposit";
import ViewFixedDeposit from "./components/fixedDeposit_components/ViewFixedDeposit";
import ApplyFixedDeposit from "./components/fixedDeposit_components/ApplyFixedDeposit";
import FixedDepositDetails from "./components/fixedDeposit_components/FixedDepositDetails";
import ViewAccount from "./components/account_components/ViewAccount";
import TransactionList from "./components/transactions_components/TransactionList";
import Withdraw from "./components/transactions_components/Withdraw";
import Deposit from "./components/transactions_components/Deposit";
import MoneyTransfer from "./components/transactions_components/MoneyTransfer";
import AccountStatement from "./components/transactions_components/AccountStatement";
import MiniStatement from "./components/transactions_components/MiniStatement";
import ResetPassword from "./components/user_components/ResetPassword";
import ViewBranchAccounts from "./components/account_components/ViewBranchAccounts";
import ViewBranchFixedDeposits from "./components/fixedDeposit_components/ViewBranchFixedDeposits";
import FixedDepositCustomerDetails from "./components/fixedDeposit_components/FixedDepositCustomerDetails";
import BranchPerformance from "./components/other_components/BranchPerformance";
import OverallPerformance from "./components/other_components/OverallPerformance";
import AddCurrentAccount from "./components/account_components/AddCurrentAccount";
import AddSavingsAccount from "./components/account_components/AddSavingsAccount";
import ViewCustomerAccounts from "./components/account_components/ViewCustomerAccounts";
import ManageBranches from "./components/branch_components/ManageBranches";

function App() {
  return (
    <div>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forget-password" element={<ForgetPassword />} />

        {/* Protected Routes wrapped using a Parent ProtectedRoute */}

        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<GetDashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/update-profile" element={<UpdateProfile />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/manage-branches" element={<ManageBranches />} />
          <Route path="/branch-details/:branchId" element={<BranchDetails />} />
          <Route path="/add-branch" element={<AddBranch />} />
          <Route path="/update-branch/:branchId" element={<UpdateBranch />} />
          <Route path="/branch-performance" element={<BranchPerformance />} />
          <Route path="/overall-performance" element={<OverallPerformance />} />
          <Route
            path="/manage-bank-managers"
            element={<ManageBankManagers />}
          />
          <Route
            path="/manage-bank-employees"
            element={<ManageBankEmployees />}
          />
          <Route path="/manage-customers" element={<ManageCustomers />} />
          <Route path="/register-customer" element={<RegisterCustomer />} />
          <Route path="/add-account" element={<AddAccount />} />
          <Route path="/open-current-account" element={<AddCurrentAccount />} />
          <Route path="/open-savings-account" element={<AddSavingsAccount />} />
          <Route path="/view-account" element={<ViewAccount />} />
          <Route path="/view-all-accounts" element={<ViewBranchAccounts />} />
          <Route
            path="/account-details/:accountId"
            element={<AccountDetails />}
          />
          <Route path="/customer-accounts/:customerId" element={<ViewCustomerAccounts />} />
          <Route path="/apply-fixed-deposit" element={<ApplyFixedDeposit />} />
          <Route path="/view-fixed-deposit" element={<ViewFixedDeposit />} />
          <Route path="/fixed-deposit" element={<FixedDeposit />} />
          <Route
            path="/fixed-deposit-details/:id"
            element={<FixedDepositDetails />}
          />
          <Route
            path="/view-fixed-deposit-details/:id"
            element={<FixedDepositCustomerDetails />}
          />
          <Route
            path="/view-all-fixed-deposits"
            element={<ViewBranchFixedDeposits />}
          />

          <Route path="/withdraw/:id" element={<Withdraw />} />
          <Route path="/deposit/:id" element={<Deposit />} />
          <Route path="/transfer-money/:id" element={<MoneyTransfer />} />

          <Route
            path="/view-transactions/accountId"
            element={<TransactionList />}
          />
          <Route
            path="/transaction-details/:transactionId"
            element={<TransactionDetails />}
          />
          <Route
            path="/account-statement/:accountId"
            element={<AccountStatement />}
          />
          <Route
            path="/mini-statement/:accountId"
            element={<MiniStatement />}
          />
          <Route path="/loan" element={<Loan />} />
          <Route path="/view-loans" element={<ViewLoans />} />
          <Route path="/apply-loan" element={<ApplyLoan />} />
          <Route
            path="/view-loan-details/:loanId"
            element={<ViewLoanDetails />}
          />
          <Route path="/manage-loans" element={<ManageLoansDashboard />} />
          <Route path="/repayment/:loanId" element={<RepaymentPage />} />
          <Route path="/manage-loan/:loanId" element={<ManageLoan />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
