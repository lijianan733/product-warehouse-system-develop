/**
*   问题:::::::::::::::::::::::::::::::> model里的字段与数据库的字段有可能不一致,model的字段并非全部都会传到后台
* 主要添加缓存数据的功能
*@class Ext.ux.data.CacheStore
*@extends Ext.data.Store
*@author oupy 整理 2012.9.18
*/
Ext.define('Ext.ux.data.CacheStore', {

    extend: 'Ext.ux.data.QueriableStore'

    , alias: 'store.cachestore'
    , autoSync: false
    /**
    * @cfg {Array} uxSnapshot
    * 快照数据(原始数据而并非model)的数组,是对外面可见供外部使用的有效数据集合,与store原有的snapshot用处是不同的
    */
    , uxSnapshot: undefined

    /**
    * @cfg {Object} extraParams
    * 查询的参数,新增加的
    * 参考proxy的同名参数.
    */
    , extraParams: {}
    /**
    * @cfg {Object} statusEnum
    * 用来标记model的状态
    * load:从后台加载回来没经过修改的数据
    * add:从界面新增的数据
    * update:把load的数据经过界面修改后保存的数据
    * remove:把load的数据在客户端删除之后的数据
    */
    , statusEnum: {
        'load': 'load'
        , 'add': 'add'
        , 'update': 'update'
        , 'delete': 'delete'
    }

    /**
    * 新增加的方法
    * @method setQueryParam
    * @param {String/Object} params 查询的参数，如果是字符串则参数名默认为query 
    * @param {Boolean}  autoLoad 是否自动加载
    */
    , setQueryParam: function (params, autoLoad) {
        this.extraParams = this.setParam(params);
        if (autoLoad) {
            this.load();
        }
    }

    //@private
    , setParam: function (params) {
        if (Ext.isString(params)) {
            params = { query: params };
        }
        return params;
    }

    /**
    * 查询时添加了extraParams参数
    * @method load
    * @param {Object} options   
    */
    , load: function (options) {
        var me = this, extraParams = this.extraParams;
        extraParams = this.setParam(extraParams);
        for (var o in extraParams) {
            me.proxy.setExtraParam(o, extraParams[o]);
        }
        this.callParent(arguments);
    }

    //@private
    //修改,把model标记为load
    , loadRecords: function (records, options) {
        var snapshot = this.uxSnapshot || [];
        for (var i = 0; i < records.length; i++) {
            snapshot.push(records[i].getData);
            this.setRecordStatus(records[i], 'load');
        }
        this.uxSnapshot = snapshot;
        this.callParent(arguments);
    }

    //@private
    //新增 设置状态
    , setRecordStatus: function (record, action) {
        var status = record.status;
        switch (status) {
            case 'load':
                if (action == "add") {
                    //不会遇到这种情况
                } else if (action == "update") {
                    record.status = 'update';
                } else if (action == "delete") {
                    record.status = 'delete';
                }
                break;
            case 'add':
                if (action == "add") {
                    //不会遇到这种情况
                } else if (action == "update") {
                    record.status = 'add';
                } else if (action == "delete") {
                    return false;
                }
                break;
            case 'update':
                if (action == "add") {
                    //不会遇到这种情况
                } else if (action == "update") {
                    record.status = 'update';
                } else if (action == "delete") {
                    record.status = 'delete';
                }
                break;
            case undefined:
                record.status = action;
                break;
        }
        return true;
    }


    //@private 修改了新增的动作
    , insert: function (index, records) {
        var me = this,
            snapshot = me.uxSnapshot || [];
        Ext.Array.each(records, function (item) {
            //snapshot.push(item.getData());
            me.setRecordStatus(item, 'add');
        }, this)
        me.uxSnapshot = snapshot;
        this.callParent([index, records]);
    }



    /** 
    * update一个store的数据   
    * @method update
    * @param {Ext.data.Model} 一个model 
    * @return {Object}  model
    */
    , update: function (model) {
        var me = this,
            instance,
            snapshot = this.uxSnapshot || [],
            id,
            obj = {};
        if (!model.isModel) {
            model = Ext.create(me.model.modelName, model);
        }
        instance = this.getById(model.getId());
        id = instance.idProperty;
        instance.beginEdit();
        instance.set(model.getData());
        instance.endEdit();
        Ext.Array.each(snapshot, function (item) {
            if (item[id] = instance.getId()) {
                obj = instance.getData();
                for (var i in obj) {
                    item[i] = obj[i];
                }
            }
        }, this)
        this.setRecordStatus(instance, 'update');
        return instance;
    }

    //@private
    , removeAll: function (silent) {
        this.callParent(arguments);
        this.uxSnapshot = [];
    }

    /**  
    * @method remove
    * @param {Ext.data.Model} record
    * @param @private {boolean}  isMove  
    * @return {Object} 此次操作的model
    */
    , remove: function (record, remote, options) {
        var snapshot = this.uxSnapshot || [],
            removed,
            options = options || {},
            operation,
            id = record.idProperty;
        Ext.Array.each(snapshot, function (item) {
            if (item[id] = record.getId()) {
                removed = item;
            }
        }, this)
        Ext.Array.remove(snapshot, removed);
        if (remote) {
            Ext.applyIf(options, {
                action: 'destroy',
                records: [record]
            });
            operation = new Ext.data.Operation(options);
            this.proxy.destroy(operation, this.onProxyWrite, this);
        } else {
            ret = this.setRecordStatus(record, 'delete');
            if (ret==false) {
                record.phantom = true;
            } else {
                record.phantom = false;
            }
            this.callParent(arguments);
        }
    }

});