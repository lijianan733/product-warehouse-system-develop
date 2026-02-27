/* 表单控件
 * 有二个模式:creating、editing、readonly，默认为editing
 *
 *
 */
Ext.define('Ext.ux.form.Panel', {
    extend: 'Ext.form.Panel',
    alias: 'widget.uxform',
    mixins: {
        configurable: 'Ext.ux.util.Configurable'
    },
    cfgModel: 'Ext.ux.configuation.ViewConfigModel',
    formText: {
        saveSuccess: 'Save Successfully',
        prompt: 'prompt'
    },
    diyGetValue: null,//自定义的获取form数据的方法
    useForEach: false,//使用forItem来遍历form中组件来设置值，获取值
    isValidForItems: false,//是否用forEach来遍历校验
    beforeSubmitDeal: null,//自定义在最终提交数据前对数据model的处理，原因是，经常有返回的数据格式和上传的数据格式不同
    afterLoadDeal: null,//自定义在加载完model里的数据后model数据的处理
    config: {
        bodyStyle: 'padding:10px',
        autoScroll: true,
        columnCount: 2,
        fieldDefaults: {
            labelAlign: 'right',
            width: 380,
            /*
                        msgTarget: 'side',
            */
            validateOnChange: false,
            plugins: [
                {
                    ptype: 'uxvalidation'
                }
            ]
        },
        create: false
    }

    /* @cfg {Number} columnCount 列数
     * Default is 2
     */

    /* @cfg {Boolean} autoMode 自动模式，根据{@Link queryParam}得到参数确定当前模式。
     * 如果url.search中没有键为{@Link queryParam}的参数，form将进入creating模式。
     * 如果{@Link create}为true，则不进行加载。
     * Default is false
     */,
    autoMode: false
    /* @cfg {String} queryParam 查询参数，多个参数使用&连接。
     * Default is id
     */,
    queryParam: 'id'
    /* @cfg {String/Array} model 模型名称。*/,
    model: Ext.emptyString
    /* @cfg {Boolean} create true则进入create模式。*/

    /* @override */,
    constructor: function (config) {
        var me = this;
        config = config || {};
        if (!Ext.Object.isEmpty(config.fieldDefaults)) {
            config.fieldDefaults = Ext.Object.merge(me.fieldDefaults, config.fieldDefaults);
        }
        Ext.applyIf(me, config);
        me.initConfig(config);
        //me.columnCount = config.columnCount || me.columnCount;
        config = Ext.merge({
            layout: {
                type: 'table',
                columns: me.config.columnCount
            },
            items: []
        }, config);
        me._items = config.items;
        config.items = []; //在loadConfigData中重新生成items
        me._autoMode = config.autoMode;
        me.addEvents("beforeload", "afterload", "beforesubmit", "editing");
        me.callParent([config]);
        if (!config.msgPanel) {
            me.msgPanel = Ext.create('Ext.panel.Panel', {
                itemId: 'errorMsg',
                hidden: true,
                bodyStyle: 'background-color: #F3D6D6',
                dock: 'top'
            });
            me.addDocked(me.msgPanel);
        } else {
            me.msgPanel = config.msgPanel;
        }

        me._param = new Ext.util.MixedCollection();
        var search = Ext.ux.util.getSearch(),
            q = me.queryParam.split('&');
        Ext.Array.forEach(q, function (p) {
            if (!Ext.isEmpty(p) && !Ext.isEmpty(search[p]))
                me._param.add(p, search[p]);
        });
        if (me.create || me._param.length == 0) {
            me.createNewForm();
        }
        if (me.remoteCfg && (me.cfgStore || me.cfgProxy || me.cfgData)) {
            me.loadConfig();
        } else {
            var data = [];
            Ext.Array.forEach(me._items, function (c) {
                data.push({
                    data: {
                        visible: true,
                        configuration: c
                    }
                });
            });
            me.loadConfigData(data);
        }
    },


    //增加不允许为空的*号
    initComponent: function () {
        var me = this;
        initResource(this.formText);
        this.on('beforeadd', function (me, field) {
            if (field.allowBlank === false)
                field.labelSeparator += '<span style="color: rgb(255, 0, 0); padding-left: 2px;">*</span>';
        });
        me.listeners = Ext.Object.merge({
            beforesubmit: me.beforeSubmitDeal || function (model, uxform) {//提交数据前的数据处理
            }
        }, me.listeners || {});
        this.callParent(arguments);
    },

    /**
     * @private
     * @override
     */
    createForm: function () {
        var me = this,
            cfg = {},
            props = me.basicFormConfigs,
            len = props.length,
            i = 0,
            prop;
        for (; i < len; ++i) {
            prop = props[i];
            cfg[prop] = me[prop];
        }
        var model = [];
        if (Ext.isString(me.model))
            model.push(me.model);
        else if (Ext.isArray(me.model))
            model = me.model;
        cfg.model = model;
        return new Ext.ux.form.Basic(me, cfg);
    }
    /*@private*/,
    loadConfigData: function (records) {

        var me = this;
        me.form.loadConfigData(records);
        if (me._autoMode && me._param.length > 0) {
            var query = {};
            me._param.eachKey(function (k, v) {
                query[k] = v;
            });
            me.loadForm({
                params: query
            });
        }
    }
    /*@private*/,
    showConfigError: function (msg) {
        var item = Ext.ComponentManager.create({
            html: '<span>' + this.configErrorText + ':<br/>' + msg + '</span>',
            border: false
        }, 'container');
        this.add(item);
    }
    /**
     *   在creating模式保存后需要调用此方法转换成editing模式，调用{@link submitForm}后会自己调用此方法
     */,
    toEditMode: function () {
        this.form.changeMode(this.form.mode.editing);
    }
    /**
     *   获取当前模式:'creating'、'editing'、'readonly'
     */,
    getCurrentMode: function () {
        return this.form.currentMode;
    },
    loadModel: function (model) {
        this.form.loadModel(model);
    },
    updateModel: function (modelName) {
        this.form.updateModel(modelName);
    },
    getModel: function (modelName) {
        return this.form.getModel(modelName);
    },
    createNewForm: function () {
        this.form.createNewForm();
    },
    copyForm: function () {
        this.form.copyForm();
    },
    loadForm: function (options) {
        this.form.loadForm(options);
    },
    submitForm: function (options) {
        this.form.submitForm(options);
    },
    resetForm: function () {
        this.form.resetForm();
    }
})
