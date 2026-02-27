Ext.Loader.syncRequire([]);
Ext.define("CGP.mmaterialprocess.processes.view.InfoTab", {
    extend: "Ext.tab.Panel",
    componentInit: false,
    region: 'center',
    itemId: 'infoTab',
    layout: 'fit',
    header: false,
    tbar: [{
        xtype: 'multilanguage_button',
        width: 100,
        disabled: true,
        itemId: 'multilanguage_button',
        btnAlwaysShow: false,
        webType: 'QRIS',
        objectClazz: 'com.qpp.qris.eds.domain.process.ProcessOperation',//com.qpp.qris.eds.domain.tech.TechType com.qpp.qris.eds.domain.tech.Tech
        objectId: ''
    }],
    initComponent: function () {
        var me = this;
        //me.title = i18n.getKey("materialInfo");
        var controller = Ext.create('CGP.mmaterialprocess.processes.controller.Controller');
        var id = me.getQueryString('id');
        var isOnly = me.getQueryString('isOnly');
        me.callParent(arguments);
        if (isOnly == 'true') {
            controller.showInfo(me, id);
        }
    },
    refreshData: function (data, isLeaf, parentId) {
        var me = this;
        var type = data.type;
        me.data = data;
        data.isLeaf = isLeaf;
        if (!me.componentInit)
            me.addItem(data);
        me.setTitle(i18n.getKey('material') + ':' + data.name);
        Ext.Array.each(me.items.items, function (item) {
            item.refreshData(data);
        });

        var multilanguage_button = me.child("toolbar").getComponent("multilanguage_button");
        multilanguage_button.objectClazz = data.clazz;
        multilanguage_button.objectId = data._id;
        multilanguage_button.checkIsNeedMultiLanguage(multilanguage_button.objectId, multilanguage_button.objectClazz, multilanguage_button.btnAlwaysShow);

        me.setActive(me.items.items[0]);

    },
    addItem: function (data) {
        var me = this;
        var baseInfo = Ext.create('CGP.mmaterialprocess.processes.view.BaseInfo');
        var inputs = Ext.create('CGP.mmaterialprocess.processes.view.ProcessIO', {
            data: data.inputs,
            itemId: 'inputs',
            title: '工序输入'
        });
        /*var spuRtType = Ext.create('CGP.mmaterialprocess.material.view.information.RtTypeDetail', {
         itemId: 'spuRtType'
         });*/
        var outputs = Ext.create('CGP.mmaterialprocess.processes.view.ProcessIO', {
            itemId: 'outputs',
            data: data.outputs,
            title: '工序输出'
        });
        var childrenList = Ext.create('CGP.mmaterialprocess.processes.view.ChildrenList');
        if (data.clazz == 'com.qpp.qris.eds.domain.process.ProcessRouting') {
            me.add([baseInfo, inputs, outputs, childrenList]);
        } else if (data.clazz == 'com.qpp.qris.eds.domain.process.ProcessOperation') {
            me.add([baseInfo, inputs, outputs]);
        }


        me.componentInit = true;
    },
    getQueryString: function (name) {
        var reg = new RegExp("(^|&)" + name + "=([^&]*)(&|$)", "i");
        var r = window.location.search.substr(1).match(reg);
        if (r != null) return decodeURIComponent(r[2]);
        return null;
    }
});