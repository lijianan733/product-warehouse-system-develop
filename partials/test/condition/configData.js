/**
 * @Description:
 * @author nan
 * @date 2023/6/5
 */
var configData = {
    conditionfieldv3: {
        "clazz": "com.qpp.cgp.domain.executecondition.InputCondition",
        "conditionType": "normal",
        "operation": {
            "clazz": "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
            "operations": [
                {
                    "clazz": "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                    "operations": [
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.VariableValue",
                            "name": "133720",
                            "valueType": "ARRAY"
                        },
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "valueType": "Array",
                            "value": "123213"
                        }
                    ],
                    "operator": "In",
                    "operationType": "nantest"
                },
                {
                    "clazz": "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                    "operations": [
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.VariableValue",
                            "name": "312312",
                            "valueType": "ARRAY"
                        },
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "valueType": "Array",
                            "value": "123"
                        }
                    ],
                    "operator": "==",
                    "operationType": "nantest"
                }
            ],
            "operator": "AND"
        },
        "type": "normal"
    },
    conditionfieldcontainer_old: {
        "clazz": "com.qpp.cgp.domain.executecondition.InputCondition",
        "conditionType": "normal",
        "operation": {
            "clazz": "com.qpp.cgp.domain.executecondition.operation.LogicalOperation",
            "operations": [
                {
                    "clazz": "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                    "operations": [
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.VariableValue",
                            "name": "1857701",
                            "valueType": "STRING"
                        },
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "valueType": "String",
                            "value": "1857703"
                        }
                    ],
                    "operator": "==",
                    "operationType": "nantest"
                },
                {
                    "clazz": "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                    "operations": [
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.VariableValue",
                            "name": "1121166",
                            "valueType": "STRING"
                        },
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "valueType": "String",
                            "value": "112312312"
                        }
                    ],
                    "operator": "==",
                    "operationType": "nantest"
                },
                {
                    "clazz": "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                    "operations": [
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.VariableValue",
                            "name": "1976299",
                            "valueType": "ARRAY"
                        },
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "valueType": "Array",
                            "value": "1976946,1976945,1976947,1976300"
                        }
                    ],
                    "operator": "==",
                    "operationType": "nantest"
                },
                {
                    "clazz": "com.qpp.cgp.domain.executecondition.operation.CompareOperation",
                    "operations": [
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.VariableValue",
                            "name": "133726",
                            "valueType": "STRING"
                        },
                        {
                            "clazz": "com.qpp.cgp.domain.executecondition.operation.value.FixValue",
                            "valueType": "String",
                            "value": ""
                        }
                    ],
                    "operator": "==",
                    "operationType": "nantest"
                }
            ],
            "operator": "AND"
        },
        "type": "normal"
    },
    domain: {
        "clazz": "com.qpp.cgp.value.ExpressionValueEx",
        "constraints": [],
        "expression": {
            "clazz": "com.qpp.cgp.expression.Expression",
            "expression": "function expression(args){function isContained(aa,bb){var flag=false;if(typeof(bb)==\"string\" && /^[\\d,/]+$/.test(bb)){bb=bb.split(\",\")}if(aa==null||aa==undefined||aa==\"\"){return false}if(bb==null||bb==undefined||bb==\"\"){return false};if(typeof bb==\"string\"||typeof bb==\"number\"||typeof bb==\"boolean\"){bb=[bb]}if(Array.isArray(bb)==false&&typeof bb!=\"string\"){bb=Java.from(bb)}for(var i=0;i<bb.length;i++){for(var j=0;j<aa.length;j++){if(aa[j]==bb[i]){flag=true;break}}if(flag==false){return flag}}return flag};function equal(arr1,arr2){var flag=true;if(typeof(arr1)==\"string\"){arr1=arr1.split(\",\")}if(typeof(arr2)==\"string\"){arr2=arr2.split(\",\")}if(arr1==\"\"||arr1==undefined||arr1==null){if(arr2.length==0){return true}else{return false}}if(arr2==\"\"||arr2==undefined||arr2==null){if(arr1.length==0){return true}else{return false}}if(Array.isArray(arr1)==false&&typeof arr1!=\"string\"){arr1=Java.from(arr1)}if(Array.isArray(arr2)==false&&typeof arr2!=\"string\"){arr2=Java.from(arr2)}if(arr1.length!==arr2.length){flag=false}else{arr1.forEach(function(item,index,arr){if(!isContained(arr2,[item])){flag=false}})}return flag}; return (attrs['nantestColor']=='blue3'&&attrs['test_length']=='112312312'&&equal(attrs['11'],['23123123','123123','213123','1111'])==true&&attrs['Function_Pentagon_box_Finish']=='')}",
            "expressionEngine": "JavaScript",
            "resultType": "Boolean"
        },
        "type": "Boolean"
    }}