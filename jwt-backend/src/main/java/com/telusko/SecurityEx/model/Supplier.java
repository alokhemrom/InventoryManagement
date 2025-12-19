package com.telusko.SecurityEx.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;


@Data
@Entity
@AllArgsConstructor
@NoArgsConstructor
public class Supplier {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    private String supplierName;
    private String contactPerson;
    private String email;
    private String phone;
    private String address;


    @ManyToOne(fetch=FetchType.LAZY)      // many suppliers can belong to one company
    @JoinColumn(name="company_id" ,referencedColumnName = "id" ,nullable = false)
    @JsonBackReference
    private Company company;

}
