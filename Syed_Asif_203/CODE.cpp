#include <iostream>
#include <string>
using namespace std;

class Employee
{
private:
    int empID;
    string name;
    string department;

public:
    void getData()
    {
        cout << "Enter Employee ID: ";
        cin >> empID;
        cin.ignore();
        cout << "Enter Employee Name: ";
        getline(cin, name);
        cout << "Enter Department: ";
        getline(cin, department);
    }
    void displayData()
    {
        cout << "\n----- Employee Information -----" << endl;
        cout << "Employee ID : " << empID << endl;
        cout << "Name        : " << name << endl;
        cout << "Department  : " << department << endl;
    }
};
int main()
{
    Employee emp;
    emp.getData();
    emp.displayData();
    return 0;
}