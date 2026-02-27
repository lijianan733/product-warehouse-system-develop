/**
 * Created by admin on 2020/8/17.
 */
Ext.define("CGP.compose.jobbatch.model.JobDirective", {
    extend: 'Ext.data.Model',
    /**
     * @cfg {Object[]} fields
     * field配置
     */
    fields: [
        {
            name: 'jobBatchId',
            type: 'int'
        },
        {
            name: 'jobConfigId',
            type: 'int'
        },
        {
            name: 'status',
            type: 'string'
        },
        {
            name: 'uuid',
            type: 'string'
        },
        {
            name: 'clazz',
            type: 'string',
            defaultValue:'com.qpp.job.domain.runtime.SingleJobDirective'
        }
    ]
});