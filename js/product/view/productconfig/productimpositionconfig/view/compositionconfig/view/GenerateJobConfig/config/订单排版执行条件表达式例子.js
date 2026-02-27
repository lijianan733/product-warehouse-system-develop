/**
 * 排版上下文位置: 对应 OrderItem 的 JobBatchGenerateObject 的 orderData 字段
 * 
 * 单选属性: 8127646 StandardTilesMaterial
 * 选项信息: 
 *      8127647 1.6mm thick
 *      8127648 2.5mm thick 
 * 例子: 如果选择 8127648 2.5mm thick， 则 expression 返回 true
 */

/**
 * 新排版上下文路径: lineItems[0].productInstance.productAttributeValueMap
 * 
 * 新排版上下文（能获取所有属性值）
 */
function expression(args) {
    var pavMap = args.context.lineItems[0].productInstance.productAttributeValueMap;

    // 获取单选属性（8127646）的产品属性值
    var pav = pavMap['8127646'];

    return pav.attributeOptionIds == '8127648';
}

/**
 * 旧排版上下文（只能获取Sku属性值）
 */
function expression(args) {
    var pavs = args.context.lineItems[0].productAttributeValues;
    var getValueByAttrId = function(attrId) { 
        for(var idx in pavs) { 
            if (pavs[idx].attributeId == attrId) { 
                return pavs[idx].attributeValue;    
            }   
        }     
    };     
    var getOptionIdByAttrId = function(attrId) { 
        for(var idx in pavs) { 
            if (pavs[idx].attributeId == attrId) {
                return pavs[idx].attributeOptionIds;    
            }   
        }     
    };     
    var getOptionIdsByAttrId = function(attrId) { 
        for(var idx in pavs) { 
            if (pavs[idx].attributeId == attrId) { 
                return pavs[idx].attributeOptionIds.split(',');    
            }   
        }     
    };

    // 获取单选属性（8127646）的属性值(选项id), 返回的是字符串类型的id，PS-返回的都是字符串类型(输入，单选)或字符串数组（多选）
    var standardTilesMaterialOptionId = getOptionIdByAttrId('8127646');

    return standardTilesMaterialOptionId == '8127648';
}

