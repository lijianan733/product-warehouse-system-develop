/**
 * Created by admin on 2019/4/10.
 */
Ext.onReady(function () {

    function getQueryString(name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return decodeURIComponent(r[2]);
        return null;
    }
    var templateType=null;
    var typeMap={impression:"IMPRESSION",page:"PAGE",text:"TEXT",description:"DESCRIPTION_PAGE"};
    for(var i in typeMap){
        if(window.location.href.indexOf(i)>0){
            templateType=typeMap[i];
        }
    }

    var store=Ext.create("CGP.compose.template.store.Impression",{
        type:templateType
    });
    var page = Ext.create('Ext.ux.ui.GridPage', {
        i18nblock: i18n.getKey('template'),
        block: 'compose/impression',
        //editPage: 'upload.html',
        //权限控制
        //accessControl: true,
        tbarCfg:{
            btnCreate: {
                disabled: true
            },
            btnDelete: {
                disabled: true
            }
        },

        gridCfg: {
            store: store,
            frame: false,
            columnDefaults: {
                autoSizeColumn: true
            },
            editAction:false,
            deleteAction:false,
            columns: [
                {
                    text: i18n.getKey('name'),
                    dataIndex: 'name',
                    xtype: 'gridcolumn',
                    itemId: 'name',
                    width: 300,
                    sortable: true
                },
                {
                    text: i18n.getKey('format'),
                    dataIndex: 'format',
                    xtype: 'gridcolumn',
                    itemId: 'format',
                    width: 120,
                    sortable: true,
                    renderer: function (value, metadata, record) {
                        var val=value.toString();
                        metadata.tdAttr = 'data-qtip="' + val + '"';
                        return val;
                    }
                },
                {
                    text: i18n.getKey('md5'),
                    dataIndex: 'md5',
                    xtype: 'gridcolumn',
                    itemId: 'md5',
                    width: 120,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return value;
                    }
                },
                {
                    text: i18n.getKey('check'),
                    dataIndex: 'url',
                    xtype: 'componentcolumn',
                    itemId: 'url',
                    flex:1,
                    renderer: function (value, metadata, record) {
                        metadata.tdAttr = 'data-qtip="' + value + '"';
                        return {
                            xtype: 'displayfield',
                            value: '<a href="'+value+'" target="_blank" style="color: blue">' + record.get("name") + '</a>'
                        }
                    }
                }
            ]},
        // 搜索框
        filterCfg: {
            height: 120,
            defaults: {
                isLike: false
            },
            items: [
                {
                    xtype: 'textfield',
                    itemId: 'name',
                    name: 'name',
                    fieldLabel: i18n.getKey('fileName'),
                    regex:new RegExp('[^\s\\\\/:\*\?\"<>\|]'),
                    regexText:'输入了以下非法字符：/\\:*?"<>|'
                }

            ]}
    });
});
