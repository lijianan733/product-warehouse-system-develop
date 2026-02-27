/**
 * Created by admin on 2020/8/12.
 */
Ext.define("CGP.compose.jobtask.model.JobTask", {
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
            name: 'singleJobConfigId',
            type: 'int'
        },
        {
            name: 'pageGroup',
            type: 'object'
        },
        {
            name: 'jobBatchIds',
            type: 'array'
        },
        {
            name: 'jobType',
            type: 'string'
        },
        {
            name: 'status',
            type: 'string'
        },
        {
            name: 'impressions',
            type: 'array'
        },
        {
            name: 'documents',
            type: 'array'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue:'com.qpp.job.domain.runtime.JobTask'
        },
        {
            name:'modifiedRecords',
            type:'array'
        }
    ],
    autoLoad: true,

    proxy: {
        type: 'uxrest',
        url: composingPath + 'api/jobTasks',
        reader: {
            type: 'json',
            root: 'data'
        }
    }
});