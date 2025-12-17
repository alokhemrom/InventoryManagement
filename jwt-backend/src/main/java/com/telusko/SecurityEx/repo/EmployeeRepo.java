package com.telusko.SecurityEx.repo;

import org.springframework.data.jpa.repository.JpaRepository;

import com.telusko.SecurityEx.model.Company;
import com.telusko.SecurityEx.model.Employee;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Map;
@Repository
public interface EmployeeRepo extends JpaRepository<Employee, Long> {
    List<Employee> findByCompany(Company company);

    @Query("select e.dept, count(e) from Employee e group by e.dept")
    List<Object[]> countEmployeesByDept();


}
