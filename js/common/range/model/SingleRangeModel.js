/**
 * @Description:
 * @author nan
 * @date 2024/10/24
 */
Ext.define('CGP.common.range.model.SingleRangeModel', {
    extend: 'Ext.data.Model',
    fields:[
        'clazz',
        'parent',
        'isInclude',
        'mergeStrategy',
        'mergeExpression',
        'min',
        'max',
        'minExp',
        'maxExp',
        'leftOpen',
        'rightOpen',
        'rangeExpression'
    ]
})