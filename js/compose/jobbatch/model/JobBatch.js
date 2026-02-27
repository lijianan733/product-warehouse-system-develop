/**
 * Created by admin on 2020/8/12.
 */
Ext.define("CGP.compose.jobbatch.model.JobBatch", {
    extend: 'Ext.data.Model',
    idProperty: '_id',
    /**
     * @cfg {Object[]} fields
     * field配置
     */
    fields: [
        {
            name: '_id',
            type: 'int',
            useNull: true
        },
        {
            name: 'orderData',
            type: 'object'
        },
        {
            name: 'orderNumber',
            type: 'string',
            convert:function(v, record){
                return record.get('orderData')["orderNumber"];
            }
        },
        {
            name: 'lineItemId',
            type: 'int',
            convert:function(v, record){
                return record.get('orderData')["lineItems"][0]["id"];
            }
        },
        {
            name: 'sku',
            type: 'string',
            convert:function(v, record){
                return record.get('orderData')["lineItems"][0]["productSku"];
            }
        },
        {
            name: 'data',
            type: 'object'
        },
        {
            name: 'jobTasks',
            type: 'array'
        },
        {
            name: 'jobDirectives',
            type: 'object'
        },
        {
            name: 'isFinished',
            type: 'boolean'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue:'com.qpp.job.domain.runtime.JobBatch'
        }
    ],
    autoLoad: true,

    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/jobBatchs',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});