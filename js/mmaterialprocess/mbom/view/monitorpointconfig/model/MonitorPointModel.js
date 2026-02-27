/**
 * Created by admin on 2019/8/28.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.monitorpointconfig.model.MonitorPointModel', {
    extend: 'Ext.data.Model',
    fields: [
        {
            name: 'materialPath',
            type: 'string'
        },
        {
            name: 'content',
            type: 'object'
        }
    ]
});
