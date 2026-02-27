/**
 * Created by admin on 2020/8/12.
 */
Ext.define("CGP.compose.jobdirective.model.JobDirective", {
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
            name: 'jobConfigId',
            type: 'int'
        },
        {
            name: 'jobBatchId',
            type: 'int'
        },
        {
            name: 'status',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string'
//            defaultValue:'com.qpp.job.domain.runtime.SingleJobDirective'
        },
        {
            name:'modifiedRecords',
            type:'array'
        }
    ],
    autoLoad: true,

    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/jobDirectives',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});