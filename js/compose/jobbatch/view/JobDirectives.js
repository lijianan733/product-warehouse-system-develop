/**
 * Created by admin on 2020/8/17.
 */
Ext.define('CGP.compose.jobbatch.view.JobDirectives',{
    extend: "Ext.form.Panel",
    layout: {
        type: 'table',
        columns: 2
    },
    bodyStyle: 'padding:10px',
    fieldDefaults: {
        labelAlign: 'right',
        labelWidth: 120,
        msgTarget: 'side',
        validateOnChange: false
    },
    data:null,

    initComponent:function(){
        var me=this;
        var dirStore=Ext.create("CGP.compose.jobbatch.store.JobDirective");
        me.items=[
            {
                name: 'jobDirectives',
                //allowBlank: false,
                xtype: 'gridfield',
                itemId: 'jobDirectives',
                gridConfig:{
                    renderTo:'documentGrid',
                    store: dirStore,
                    height: 300,
                    width: 600,
                    columns: [
                        {
                            xtype: 'rownumberer'
                        },
                        {
                            text: i18n.getKey('uuid'),
                            dataIndex: 'uuid',
                            xtype: 'gridcolumn',
                            itemId: 'uuid',
                            flex: 1,
                            renderer: function (value, metadata, record) {
                                metadata.tdAttr = 'data-qtip="' + value + '"';
                                return value;
                            }
                        },
                        {
                            text: i18n.getKey('jobBatchId'),
                            dataIndex: 'jobBatchId',
                            xtype: 'gridcolumn',
                            itemId: 'jobBatchId',
                            sortable: true
                        },
                        {
                            text: i18n.getKey('jobConfigId'),
                            dataIndex: 'jobConfigId',
                            xtype: 'gridcolumn',
                            itemId: 'jobConfigId',
                            width: 120,
                            sortable: true
                        },
                        {
                            text: i18n.getKey('status'),
                            dataIndex: 'status',
                            xtype: 'gridcolumn',
                            itemId: 'status',
                            width: 120,
                            renderer: function (value, metadata, record) {
                                return value;
                            }
                        }
                    ]
                }

            }
        ];
        me.callParent(arguments);
    },

    listeners: {
        afterrender:function(comp){
            var me=this;
            if(me.data){
                me.setValue(me.data);
            }
        }
    },
    setValue: function (data) {
        var me=this;
        var items = me.items.items;
        items[0].setSubmitValue(data);
    }
})